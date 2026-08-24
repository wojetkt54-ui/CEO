'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { allNodes, categories, KnowledgeNode, nodeById, rootNode } from './data';
import { Language, localizeNode, ui } from './i18n';

type View = 'map' | 'framework' | 'roadmap' | 'checklist';
const palette = ['#f07b68','#d9a441','#49ad87','#62a6d8','#927bd2','#df82a9','#42aeb2','#ec9155','#7893d7','#a47a60','#4597a3','#b36f95'];

const textOf = (node: KnowledgeNode, language: Language) => [node.title,node.summary,node.principle,node.example,...(node.bullets ?? []),...(node.action ?? []),...(node.steps ?? [])].join(' ').toLocaleLowerCase(language);

function pathTo(id: string) {
  const entry = nodeById.get(id);
  return entry ? [...entry.parents, entry.node] : [rootNode];
}

function kindLabel(kind: string | undefined, language: Language) {
  const u=ui[language];
  return ({framework:u.framework,roadmap:u.roadmap,checklist:u.checklist,org:u.org,idea:u.idea} as Record<string,string>)[kind ?? 'idea'];
}

function DetailContent({node,onNavigate,language}:{node:KnowledgeNode,onNavigate:(id:string)=>void,language:Language}) {
  const u=ui[language];
  return <>
    <p className="panel-kicker">{node.source !== undefined ? `${u.point} ${node.source} · ` : ''}{kindLabel(node.kind,language)}</p>
    <h2>{node.title}</h2>
    {node.principle && <blockquote>“{node.principle}”</blockquote>}
    {node.summary && <section><h3>{u.ideaHead}</h3><p>{node.summary}</p></section>}
    {!!node.bullets?.length && <section><h3>{u.explanation}</h3><ul>{node.bullets.map(item=><li key={item}>{item}</li>)}</ul></section>}
    {node.kind === 'framework' && node.ratios && <div className="ratio-viz">{node.ratios.map(r=><div key={r.label} style={{'--ratio':`${r.value}%`} as React.CSSProperties}><span><b>{r.value}%</b>{r.label}</span><i/><small>{r.note}</small></div>)}</div>}
    {(node.kind === 'framework' || node.kind === 'roadmap' || node.kind === 'org') && node.steps && <div className={`steps-viz ${node.kind}`}>{node.steps.map((step,i)=><div key={`${step}-${i}`}><span>{step}</span>{i<node.steps!.length-1 && <b>→</b>}</div>)}</div>}
    {node.example && <section className="example"><h3>{u.example}</h3><p>{node.example}</p></section>}
    {!!node.action?.length && <section className="action-box"><h3>{node.kind === 'checklist' ? u.decision : u.action}</h3>{node.action.map((a,i)=><label key={a}><input type="checkbox"/><span>{a}</span><em>{i+1}</em></label>)}</section>}
    {!!node.related?.length && <section><h3>{u.related}</h3><div className="related-list">{node.related.map(id=>{const rel=nodeById.get(id)?.node;return rel?<button key={id} onClick={()=>onNavigate(id)}>{localizeNode(rel,language).title}<span>↗</span></button>:null})}</div></section>}
  </>;
}

export default function Home() {
  const [language,setLanguage] = useState<Language>('pl');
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
  const mapViewport = useRef<HTMLDivElement>(null);
  const selectedRaw = nodeById.get(selectedId)?.node ?? rootNode;
  const selected = localizeNode(selectedRaw,language);
  const activeCat = categories.find(c=>c.id===activeCategory) ?? null;
  const activeGrp = activeCat?.children?.find(g=>g.id===activeGroup) ?? null;
  const categoryIndex = Math.max(0,categories.findIndex(c=>c.id===activeCategory));
  const groupIndex = Math.max(0,activeCat?.children?.findIndex(g=>g.id===activeGroup) ?? 0);
  const categoryTop = 28 + (focus ? 0 : categoryIndex * 82);
  const groupTop = categoryTop;
  const leafTop = groupTop + 34 + groupIndex * 66;
  const canvasHeight = Math.max(1100,groupTop + (activeCat?.children?.length ?? 0) * 66 + 120,leafTop + (activeGrp?.children?.length ?? 0) * 70 + 120);
  const crumbs = pathTo(selectedId).filter((item,i,arr)=>i===0 || item.id!==arr[i-1].id);
  const u=ui[language];

  useEffect(()=>{const saved=window.localStorage.getItem('cwb-language');if(saved==='pl'||saved==='en')setLanguage(saved)},[]);
  useEffect(()=>{window.localStorage.setItem('cwb-language',language);document.documentElement.lang=language},[language]);

  const results = useMemo(()=>{
    const q=query.trim().toLocaleLowerCase(language);
    if(!q) return [];
    return allNodes.filter(({node})=>node.children?.length || node.id==='root' ? false : textOf(localizeNode(node,language),language).includes(q)).slice(0,20);
  },[query,language]);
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
    else {
      setActiveCategory(id);setActiveGroup(null);setSelectedId(id);
      const index=Math.max(0,categories.findIndex(c=>c.id===id));
      requestAnimationFrame(()=>requestAnimationFrame(()=>mapViewport.current?.scrollTo({left:Math.max(mapViewport.current.scrollLeft,420*zoom),top:Math.max(0,(28+index*82-110)*zoom),behavior:'smooth'})));
    }
    setDetailsOpen(true);
  }
  function selectGroup(id:string) {
    if(activeGroup===id){setActiveGroup(null);setSelectedId(activeCategory ?? 'root');}
    else {
      setActiveGroup(id);setSelectedId(id);
      const index=Math.max(0,activeCat?.children?.findIndex(g=>g.id===id) ?? 0);
      requestAnimationFrame(()=>requestAnimationFrame(()=>mapViewport.current?.scrollTo({left:Math.max(mapViewport.current.scrollLeft,700*zoom),top:Math.max(0,(groupTop+index*66-110)*zoom),behavior:'smooth'})));
    }
    setDetailsOpen(true);
  }
  function resetView(){setZoom(.86);mapViewport.current?.scrollTo({left:0,top:0,behavior:'smooth'})}
  function goBack(){const p=pathTo(selectedId);const back=p[p.length-2] ?? rootNode;navigate(back.id)}

  return <main className="app-shell" data-theme={theme}>
    <header className="topbar">
      <button className="brand-mark" onClick={()=>navigate('root')} aria-label={language==='pl'?'Wróć do centrum':'Return to the center'}><span className="brand-symbol" aria-hidden="true"><i/><i/></span></button>
      <div className="brand-copy"><p className="eyebrow">{u.system}</p><h1>{language==='pl'?'Komunikacja bez granic':'Communication Without Borders'}</h1></div>
      <div className="top-actions"><button onClick={()=>setSearchOpen(true)} aria-label={u.search}>⌕ <span>{u.search}</span><kbd>⌘ K</kbd></button><div className="language-toggle" aria-label="Language"><button className={language==='pl'?'active':''} onClick={()=>setLanguage('pl')}>PL</button><button className={language==='en'?'active':''} onClick={()=>setLanguage('en')}>EN</button></div><button onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label={language==='pl'?'Zmień motyw':'Change theme'}>{theme==='light'?'☾':'☀'}</button></div>
    </header>
    <section className={`workspace ${detailsOpen?'with-details':''}`}>
      <aside className="rail">
        <p className="rail-label">{u.view}</p>
        {([['map','⌘',u.map],['framework','◇',u.frameworks],['roadmap','↗',u.roadmaps],['checklist','✓',u.decisions]] as [View,string,string][]).map(([id,icon,label])=><button key={id} className={view===id?'rail-active':''} onClick={()=>setView(id)}><i>{icon}</i><span>{label}</span>{id!=='map'&&<em>{allNodes.filter(x=>x.node.kind===id).length}</em>}</button>)}
        <p className="rail-label categories-label">{u.categories}</p>
        <div className="rail-categories">{categories.map((cat,i)=>{const c=localizeNode(cat,language);return <button key={cat.id} onClick={()=>selectCategory(cat.id)} className={activeCategory===cat.id?'cat-active':''}><i style={{background:palette[i]}}>{cat.icon}</i><span>{c.title}</span></button>})}</div>
        <div className="mission-card"><span>{u.mission}</span><p>{u.missionCopy}</p><small>{u.points}</small></div>
      </aside>

      <div className="main-surface">
        <div className="breadcrumbs">
          {crumbs.map((c,i)=><span key={`${c.id}-${i}`}><button onClick={()=>navigate(c.id)}>{i===0?'CWB':localizeNode(c,language).title}</button>{i<crumbs.length-1&&<b>›</b>}</span>)}
        </div>
        {view==='map' ? <>
          <div className="map-toolbar"><button onClick={()=>setZoom(Math.max(.48,zoom-.1))}>−</button><b>{Math.round(zoom*100)}%</b><button onClick={()=>setZoom(Math.min(1.35,zoom+.1))}>＋</button><button onClick={resetView}>⌖ <span>{u.center}</span></button><button className={focus?'active':''} onClick={()=>setFocus(!focus)} disabled={!activeCategory}>◉ <span>{focus?u.fullMap:u.focus}</span></button></div>
          <div className="map-viewport" ref={mapViewport}>
            <div className="map-stage" style={{width:1510*zoom,height:canvasHeight*zoom}}>
            <div className="map-canvas" style={{height:canvasHeight,transform:`scale(${zoom})`}}>
              <button className={`core-node ${selectedId==='root'?'selected':''}`} onClick={()=>navigate('root')}><span>🌍</span><strong>{language==='pl'?<>KOMUNIKACJA<br/>BEZ GRANIC</>:<>COMMUNICATION<br/>WITHOUT BORDERS</>}</strong><small>{u.missionCopy}</small></button>
              <div className="root-trunk"/>
              <div className={`category-column ${focus?'focus-on':''}`}>
                {categories.map((cat,i)=> <div className={`map-row category-row ${focus&&activeCategory!==cat.id?'hidden-branch':''}`} key={cat.id}>
                  <span className="connector"/><button className={`map-node category-map-node ${activeCategory===cat.id?'active':''}`} style={{'--node-color':palette[i]} as React.CSSProperties} onClick={()=>selectCategory(cat.id)}><i>{cat.icon}</i><span><small>0{i+1}</small>{localizeNode(cat,language).title}</span><b>{activeCategory===cat.id?'−':'+'}</b></button>
                </div>)}
              </div>
              {activeCat && <div className="group-column" style={{top:groupTop}}><p>{activeCat.icon} {localizeNode(activeCat,language).title.toUpperCase()}</p>{activeCat.children?.map((grp,i)=><div className="map-row" key={grp.id}><span className="connector"/><button className={`map-node group-map-node ${activeGroup===grp.id?'active':''}`} onClick={()=>selectGroup(grp.id)}><em>{String(i+1).padStart(2,'0')}</em><span>{localizeNode(grp,language).title}</span><b>{activeGroup===grp.id?'−':'+'}</b></button></div>)}</div>}
              {activeGrp && <div className="leaf-column" style={{top:leafTop}}><p>{localizeNode(activeGrp,language).title.toUpperCase()}</p>{activeGrp.children?.map(node=>{const ln=localizeNode(node,language);return <div className="map-row" key={node.id}><span className="connector"/><button className={`map-node leaf-map-node ${selectedId===node.id?'active':''}`} onClick={()=>navigate(node.id)}><i>{node.kind==='framework'?'◇':node.kind==='roadmap'?'↗':node.kind==='checklist'?'✓':node.kind==='org'?'♙':'•'}</i><span><small>{kindLabel(node.kind,language)} · {node.source}</small>{ln.title}</span><b>›</b></button></div>})}</div>}
            </div>
            </div>
          </div>
          <div className="mobile-browser"><div className="mobile-nav"><button onClick={goBack} disabled={selectedId==='root'}>← {u.back}</button><strong>{selected.title}</strong></div><div className="mobile-cards">{(selected.children ?? (pathTo(selectedId).at(-2)?.children ?? [])).map(child=>{const lc=localizeNode(child,language);return <button key={child.id} onClick={()=>navigate(child.id)}><i>{child.icon ?? (child.kind==='framework'?'◇':child.kind==='roadmap'?'↗':'•')}</i><span><b>{lc.title}</b><small>{lc.summary?.slice(0,96) ?? `${child.children?.length ?? 0} ${language==='pl'?'elementów':'items'}`}</small></span><em>›</em></button>})}</div>{!selected.children?.length&&<button className="mobile-details" onClick={()=>setDetailsOpen(true)}>{u.read}</button>}</div>
        </> : <div className="collection-view"><div className="collection-head"><p>{view==='framework'?u.systems:view==='roadmap'?u.time:u.questions}</p><h2>{view==='framework'?u.frameworks:view==='roadmap'?u.roadmaps:u.checklist}</h2><span>{collection.length} {u.elements}</span></div><div className="collection-grid">{collection.map(node=>{const ln=localizeNode(node,language);return <button key={node.id} onClick={()=>navigate(node.id)}><p>{kindLabel(node.kind,language)} · {node.source}</p><h3>{ln.title}</h3><span>{ln.summary}</span>{ln.ratios&&<div className="tiny-ratio">{ln.ratios.map(r=><i key={r.label} style={{width:`${r.value}%`}}/> )}</div>}{ln.steps&&<div className="tiny-steps">{ln.steps.slice(0,5).map((s,i)=><em key={`${s}-${i}`}>{s}</em>)}</div>}<b>{u.open} ↗</b></button>})}</div></div>}
      </div>

      {detailsOpen && <aside className="detail-panel"><button className="panel-back" onClick={goBack} disabled={selectedId==='root'} aria-label={u.back} title={u.back}>←</button><button className="panel-close" onClick={()=>setDetailsOpen(false)} aria-label={language==='pl'?'Zamknij':'Close'}>×</button><DetailContent node={selected} onNavigate={navigate} language={language}/>{selected.children?.length && <section><h3>{u.branch}</h3><div className="related-list">{selected.children.map(c=><button key={c.id} onClick={()=>navigate(c.id)}>{localizeNode(c,language).title}<span>›</span></button>)}</div></section>}{selected.id!=='root'&&<button className="focus-button" onClick={()=>{setFocus(true);const cat=pathTo(selected.id).find(x=>categories.some(c=>c.id===x.id));if(cat)setActiveCategory(cat.id)}}>◉ {u.focusBranch}</button>}</aside>}
    </section>

    {searchOpen && <div className="search-layer" onMouseDown={e=>{if(e.target===e.currentTarget)setSearchOpen(false)}}><div className="search-dialog"><div className="search-input"><span>⌕</span><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder={u.searchPlaceholder}/><button onClick={()=>setSearchOpen(false)}>ESC</button></div><div className="search-meta">{query?`${results.length} ${u.results}`:u.searchHint}</div><div className="search-results">{results.map(({node,parents})=>{const ln=localizeNode(node,language);return <button key={node.id} onClick={()=>navigate(node.id)}><i>{node.kind==='framework'?'◇':node.kind==='roadmap'?'↗':node.kind==='checklist'?'✓':'•'}</i><span><b>{ln.title}</b><small>{parents.filter(p=>p.id!=='root').map(p=>localizeNode(p,language).title).join(' → ')}</small><em>{ln.summary}</em></span><strong>↗</strong></button>})}{query&&!results.length&&<p>{u.noResults}</p>}</div></div></div>}
  </main>;
}
