'use client';

import { PointerEvent, useMemo, useRef, useState } from 'react';
import { allNodes, categories, KnowledgeNode, nodeById, rootNode } from './data';

type View = 'map' | 'framework' | 'roadmap' | 'checklist';
const palette = ['#e46f55','#b88b37','#2f9b73','#4389b7','#8068bc','#ca6f91','#279296','#d7783d','#647fc0','#8c684f','#267985','#9c5f80'];

const textOf = (node: KnowledgeNode) => [node.title,node.summary,node.principle,node.example,...(node.bullets ?? []),...(node.action ?? []),...(node.steps ?? [])].join(' ').toLocaleLowerCase('pl');

function pathTo(id: string) {
  const entry = nodeById.get(id);
  return entry ? [...entry.parents, entry.node] : [rootNode];
}

function kindLabel(kind?: string) {
  return ({framework:'FRAMEWORK',roadmap:'ROADMAP',checklist:'CHECKLIST',org:'STRUKTURA',idea:'ZASADA'} as Record<string,string>)[kind ?? 'idea'];
}

function DetailContent({node,onNavigate}:{node:KnowledgeNode,onNavigate:(id:string)=>void}) {
  return <>
    <p className="panel-kicker">{node.source !== undefined ? `PUNKT ${node.source} · ` : ''}{kindLabel(node.kind)}</p>
    <h2>{node.title}</h2>
    {node.principle && <blockquote>“{node.principle}”</blockquote>}
    {node.summary && <section><h3>Idea</h3><p>{node.summary}</p></section>}
    {!!node.bullets?.length && <section><h3>Pełne wyjaśnienie</h3><ul>{node.bullets.map(item=><li key={item}>{item}</li>)}</ul></section>}
    {node.kind === 'framework' && node.ratios && <div className="ratio-viz">{node.ratios.map(r=><div key={r.label} style={{'--ratio':`${r.value}%`} as React.CSSProperties}><span><b>{r.value}%</b>{r.label}</span><i/><small>{r.note}</small></div>)}</div>}
    {(node.kind === 'framework' || node.kind === 'roadmap' || node.kind === 'org') && node.steps && <div className={`steps-viz ${node.kind}`}>{node.steps.map((step,i)=><div key={`${step}-${i}`}><span>{step}</span>{i<node.steps!.length-1 && <b>→</b>}</div>)}</div>}
    {node.example && <section className="example"><h3>Przykład</h3><p>{node.example}</p></section>}
    {!!node.action?.length && <section className="action-box"><h3>{node.kind === 'checklist' ? 'Decision / checklist' : 'What do I actually do?'}</h3>{node.action.map((a,i)=><label key={a}><input type="checkbox"/><span>{a}</span><em>{i+1}</em></label>)}</section>}
    {!!node.related?.length && <section><h3>Powiązane koncepcje</h3><div className="related-list">{node.related.map(id=>{const rel=nodeById.get(id)?.node;return rel?<button key={id} onClick={()=>onNavigate(id)}>{rel.title}<span>↗</span></button>:null})}</div></section>}
  </>;
}

export default function Home() {
  const [selectedId,setSelectedId] = useState('root');
  const [activeCategory,setActiveCategory] = useState<string | null>(null);
  const [activeGroup,setActiveGroup] = useState<string | null>(null);
  const [focus,setFocus] = useState(false);
  const [theme,setTheme] = useState<'light'|'dark'>('light');
  const [view,setView] = useState<View>('map');
  const [query,setQuery] = useState('');
  const [searchOpen,setSearchOpen] = useState(false);
  const [detailsOpen,setDetailsOpen] = useState(true);
  const [zoom,setZoom] = useState(0.86);
  const [pan,setPan] = useState({x:12,y:8});
  const drag = useRef<{x:number;y:number;px:number;py:number}|null>(null);
  const selected = nodeById.get(selectedId)?.node ?? rootNode;
  const activeCat = categories.find(c=>c.id===activeCategory) ?? null;
  const activeGrp = activeCat?.children?.find(g=>g.id===activeGroup) ?? null;
  const crumbs = pathTo(selectedId).filter((item,i,arr)=>i===0 || item.id!==arr[i-1].id);

  const results = useMemo(()=>{
    const q=query.trim().toLocaleLowerCase('pl');
    if(!q) return [];
    return allNodes.filter(({node})=>node.children?.length || node.id==='root' ? false : textOf(node).includes(q)).slice(0,20);
  },[query]);
  const collection = useMemo(()=>allNodes.map(x=>x.node).filter(node=>node.kind===view),[view]);

  function navigate(id:string) {
    const p=pathTo(id);
    const cat=p.find(x=>categories.some(c=>c.id===x.id));
    const grp=p.find(x=>cat?.children?.some(g=>g.id===x.id));
    setActiveCategory(cat?.id ?? (categories.some(c=>c.id===id)?id:null));
    setActiveGroup(grp?.id ?? null);
    setSelectedId(id); setDetailsOpen(true); setSearchOpen(false); setView('map');
  }
  function selectCategory(id:string) {
    if(activeCategory===id){setActiveCategory(null);setActiveGroup(null);setSelectedId('root');}
    else {setActiveCategory(id);setActiveGroup(null);setSelectedId(id);}
    setDetailsOpen(true);
  }
  function selectGroup(id:string) {
    if(activeGroup===id){setActiveGroup(null);setSelectedId(activeCategory ?? 'root');}
    else {setActiveGroup(id);setSelectedId(id);}
    setDetailsOpen(true);
  }
  function startDrag(e:PointerEvent<HTMLDivElement>){if((e.target as HTMLElement).closest('button'))return;drag.current={x:e.clientX,y:e.clientY,px:pan.x,py:pan.y};e.currentTarget.setPointerCapture(e.pointerId)}
  function moveDrag(e:PointerEvent<HTMLDivElement>){if(!drag.current)return;setPan({x:drag.current.px+e.clientX-drag.current.x,y:drag.current.py+e.clientY-drag.current.y})}
  function stopDrag(){drag.current=null}
  function resetView(){setZoom(.86);setPan({x:12,y:8})}
  function goBack(){const p=pathTo(selectedId);const back=p[p.length-2] ?? rootNode;navigate(back.id)}

  return <main className="app-shell" data-theme={theme}>
    <header className="topbar">
      <button className="brand-mark" onClick={()=>navigate('root')} aria-label="Wróć do centrum">CWB</button>
      <div className="brand-copy"><p className="eyebrow">CEO KNOWLEDGE SYSTEM</p><h1>Communication Without Borders</h1></div>
      <div className="top-actions"><button onClick={()=>setSearchOpen(true)} aria-label="Szukaj">⌕ <span>Szukaj</span><kbd>⌘ K</kbd></button><button onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label="Zmień motyw">{theme==='light'?'☾':'☀'}</button></div>
    </header>
    <section className={`workspace ${detailsOpen?'with-details':''}`}>
      <aside className="rail">
        <p className="rail-label">WIDOK</p>
        {([['map','⌘','Mapa wiedzy'],['framework','◇','Frameworki'],['roadmap','↗','Roadmapy'],['checklist','✓','Decyzje']] as [View,string,string][]).map(([id,icon,label])=><button key={id} className={view===id?'rail-active':''} onClick={()=>setView(id)}><i>{icon}</i><span>{label}</span>{id!=='map'&&<em>{allNodes.filter(x=>x.node.kind===id).length}</em>}</button>)}
        <p className="rail-label categories-label">KATEGORIE</p>
        <div className="rail-categories">{categories.map((cat,i)=><button key={cat.id} onClick={()=>selectCategory(cat.id)} className={activeCategory===cat.id?'cat-active':''}><i style={{background:palette[i]}}>{cat.icon}</i><span>{cat.title}</span></button>)}</div>
        <div className="mission-card"><span>GŁÓWNA MISJA</span><p>Pomagać ludziom naprawdę się ze sobą komunikować.</p><small>106 punktów wiedzy</small></div>
      </aside>

      <div className="main-surface">
        <div className="breadcrumbs">
          {crumbs.map((c,i)=><span key={`${c.id}-${i}`}><button onClick={()=>navigate(c.id)}>{i===0?'CWB':c.title}</button>{i<crumbs.length-1&&<b>›</b>}</span>)}
        </div>
        {view==='map' ? <>
          <div className="map-toolbar"><button onClick={()=>setZoom(Math.max(.48,zoom-.1))}>−</button><b>{Math.round(zoom*100)}%</b><button onClick={()=>setZoom(Math.min(1.35,zoom+.1))}>＋</button><button onClick={resetView}>⌖ <span>Center</span></button><button className={focus?'active':''} onClick={()=>setFocus(!focus)} disabled={!activeCategory}>◉ <span>{focus?'Show Full Map':'Focus'}</span></button></div>
          <div className="map-viewport" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag}>
            <div className="map-canvas" style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`}}>
              <button className={`core-node ${selectedId==='root'?'selected':''}`} onClick={()=>navigate('root')}><span>🌍</span><strong>COMMUNICATION<br/>WITHOUT BORDERS</strong><small>Pomagać ludziom naprawdę<br/>się ze sobą komunikować</small></button>
              <div className="root-trunk"/>
              <div className={`category-column ${focus?'focus-on':''}`}>
                {categories.map((cat,i)=> <div className={`map-row category-row ${focus&&activeCategory!==cat.id?'hidden-branch':''}`} key={cat.id}>
                  <span className="connector"/><button className={`map-node category-map-node ${activeCategory===cat.id?'active':''}`} style={{'--node-color':palette[i]} as React.CSSProperties} onClick={()=>selectCategory(cat.id)}><i>{cat.icon}</i><span><small>0{i+1}</small>{cat.title}</span><b>{activeCategory===cat.id?'−':'+'}</b></button>
                </div>)}
              </div>
              {activeCat && <div className="group-column"><p>{activeCat.icon} {activeCat.title.toUpperCase()}</p>{activeCat.children?.map((grp,i)=><div className="map-row" key={grp.id}><span className="connector"/><button className={`map-node group-map-node ${activeGroup===grp.id?'active':''}`} onClick={()=>selectGroup(grp.id)}><em>{String(i+1).padStart(2,'0')}</em><span>{grp.title}</span><b>{activeGroup===grp.id?'−':'+'}</b></button></div>)}</div>}
              {activeGrp && <div className="leaf-column"><p>{activeGrp.title.toUpperCase()}</p>{activeGrp.children?.map(node=><div className="map-row" key={node.id}><span className="connector"/><button className={`map-node leaf-map-node ${selectedId===node.id?'active':''}`} onClick={()=>navigate(node.id)}><i>{node.kind==='framework'?'◇':node.kind==='roadmap'?'↗':node.kind==='checklist'?'✓':node.kind==='org'?'♙':'•'}</i><span><small>{kindLabel(node.kind)} · {node.source}</small>{node.title}</span><b>›</b></button></div>)}</div>}
            </div>
          </div>
          <div className="mobile-browser"><div className="mobile-nav"><button onClick={goBack} disabled={selectedId==='root'}>← Wstecz</button><strong>{selected.title}</strong></div><div className="mobile-cards">{(selected.children ?? (pathTo(selectedId).at(-2)?.children ?? [])).map(child=><button key={child.id} onClick={()=>navigate(child.id)}><i>{child.icon ?? (child.kind==='framework'?'◇':child.kind==='roadmap'?'↗':'•')}</i><span><b>{child.title}</b><small>{child.summary?.slice(0,96) ?? `${child.children?.length ?? 0} elementów`}</small></span><em>›</em></button>)}</div>{!selected.children?.length&&<button className="mobile-details" onClick={()=>setDetailsOpen(true)}>Czytaj szczegóły</button>}</div>
        </> : <div className="collection-view"><div className="collection-head"><p>{view==='framework'?'SYSTEMY I PROPORCJE':view==='roadmap'?'ROZWÓJ W CZASIE':'PYTANIA DECYZYJNE'}</p><h2>{view==='framework'?'Frameworki':view==='roadmap'?'Roadmapy':'Checklisty'}</h2><span>{collection.length} elementów z całej bazy wiedzy</span></div><div className="collection-grid">{collection.map(node=><button key={node.id} onClick={()=>navigate(node.id)}><p>{kindLabel(node.kind)} · {node.source}</p><h3>{node.title}</h3><span>{node.summary}</span>{node.ratios&&<div className="tiny-ratio">{node.ratios.map(r=><i key={r.label} style={{width:`${r.value}%`}}/> )}</div>}{node.steps&&<div className="tiny-steps">{node.steps.slice(0,5).map((s,i)=><em key={`${s}-${i}`}>{s}</em>)}</div>}<b>Otwórz ↗</b></button>)}</div></div>}
      </div>

      {detailsOpen && <aside className="detail-panel"><button className="panel-close" onClick={()=>setDetailsOpen(false)}>×</button><DetailContent node={selected} onNavigate={navigate}/>{selected.children?.length && <section><h3>W tej gałęzi</h3><div className="related-list">{selected.children.map(c=><button key={c.id} onClick={()=>navigate(c.id)}>{c.title}<span>›</span></button>)}</div></section>}{selected.id!=='root'&&<button className="focus-button" onClick={()=>{setFocus(true);const cat=pathTo(selected.id).find(x=>categories.some(c=>c.id===x.id));if(cat)setActiveCategory(cat.id)}}>◉ Skup się na tej gałęzi</button>}</aside>}
    </section>

    {searchOpen && <div className="search-layer" onMouseDown={e=>{if(e.target===e.currentTarget)setSearchOpen(false)}}><div className="search-dialog"><div className="search-input"><span>⌕</span><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Szukaj: feedback, confidence, translation…"/><button onClick={()=>setSearchOpen(false)}>ESC</button></div><div className="search-meta">{query?`${results.length} wyników`:'Przeszukaj 106 punktów, przykłady, frameworki i działania'}</div><div className="search-results">{results.map(({node,parents})=><button key={node.id} onClick={()=>navigate(node.id)}><i>{node.kind==='framework'?'◇':node.kind==='roadmap'?'↗':node.kind==='checklist'?'✓':'•'}</i><span><b>{node.title}</b><small>{parents.filter(p=>p.id!=='root').map(p=>p.title).join(' → ')}</small><em>{node.summary}</em></span><strong>↗</strong></button>)}{query&&!results.length&&<p>Brak wyników. Spróbuj innego hasła.</p>}</div></div></div>}
  </main>;
}
