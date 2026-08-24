export type NodeKind = 'idea' | 'framework' | 'roadmap' | 'checklist' | 'org';
export type KnowledgeNode = {
  id: string; title: string; icon?: string; source?: number; kind?: NodeKind;
  summary?: string; principle?: string; bullets?: string[]; example?: string;
  action?: string[]; steps?: string[]; ratios?: { label: string; value: number; note: string }[];
  related?: string[]; children?: KnowledgeNode[];
};

const n = (source: number, id: string, title: string, summary: string, bullets: string[] = [], extra: Partial<KnowledgeNode> = {}): KnowledgeNode => ({ id, title, source, summary, bullets, kind: 'idea', ...extra });
const g = (id: string, title: string, children: KnowledgeNode[]): KnowledgeNode => ({ id, title, children });

export const categories: KnowledgeNode[] = [
  { id:'mission', title:'Mission & Why', icon:'🎯', children:[
    g('mission-core','Rdzeń misji',[
      n(0,'communication-without-borders','Communication Without Borders','Pomagać ludziom naprawdę się ze sobą porozumiewać. Angielski jest pierwszym narzędziem, a technologia późniejszym rozwinięciem tej samej misji.',[
        'Pierwsze narzędzie: English as a Lingua Franca.','Nie chodzi przede wszystkim o testy, certyfikaty ani perfekcyjną gramatykę. Pytanie brzmi: czy dwie osoby potrafią się zrozumieć?','Etap drugi: AI contextual translation, aplikacja, urządzenia i okulary tłumaczące.'
      ],{principle:'Communication > Perfection',related:['core-belief','product-philosophy','final-company-identity']}),
      n(2,'customer-first','Customer First','Follower jest narzędziem dotarcia. Customer jest człowiekiem, któremu rozwiązujesz problem.',[
        'Czytaj komentarze: pytania, frustracje, prośby i powtarzające się problemy.','Każdy materiał zaczynaj od pytania: jaki problem rozwiązuję?','10 000 idealnie dopasowanych osób może być więcej warte niż milion przypadkowych widzów.'
      ],{principle:'Customers > Followers',action:['Zapisuj customer pains z komentarzy.','Sprawdzaj, kto wraca, stosuje rady i zostaje klientem.'],related:['customer-pain-database','data-system','free-pdf-test']}),
      n(3,'core-belief','Core Belief','Każdy może zacząć mówić po angielsku od pierwszego dnia; poprawność rośnie podczas używania języka.',[
        'Nie atakuj ludzi. Kwestionuj idee: „najpierw cała gramatyka”, „błąd to porażka”, „test mierzy komunikację”.','Chcesz być kojarzony jako „ten od mówienia od pierwszego dnia”.'
      ],{principle:'Speak → Feedback → Improve → Speak Again',kind:'framework',steps:['Speak','Feedback','Improve','Speak again'],related:['first-voice','app-core-loop']})
    ]),
    g('mission-roadmaps','Droga do misji',[
      n(1,'business-roadmap','Business Roadmap','Najpierw budujesz kompetencje i rozumienie klienta, później organizację.',[
        'Nie zaczynaj od wielkiej firmy. Buduj wiedzę, nauczanie, sprzedaż, negocjacje, leadership, content i znajomość Chin.','Praca nauczyciela w Chinach daje income, experience i customer research.'
      ],{kind:'roadmap',steps:['Teacher','Creator','Trusted Educator','Community','Course','App','Founder','CEO','Communication Company'],related:['customer-pain-database','long-term-technology-roadmap','ceo-evolution']}),
      n(102,'final-company-identity','Final Company Identity','Ewolucja od nauczyciela angielskiego do firmy komunikacyjnej, przywiązanej do problemu barier między ludźmi — nie do jednego medium.',[],{kind:'roadmap',steps:['English teacher','English creator','Education company','Language technology company','Communication Company'],principle:'One problem: barriers between people',related:['communication-without-borders','long-term-technology-roadmap']}),
      n(106,'map-architecture','Architektura mapy','Wiedza rozwija się stopniowo: jedna myśl prowadzi do rozwinięcia, konkretnej zasady i działania. Setki informacji nie muszą być widoczne jednocześnie.',[
        '12 głównych kategorii.','Progressive disclosure zamiast ściany notatek.','System: Mission → Principles → Strategy → Systems → Actions → Measurement → Learning → Scale.'
      ],{kind:'framework',steps:['Mission','Principles','Strategy','Systems','Actions','Measurement','Learning','Scale']})
    ])
  ]},

  { id:'brand', title:'Brand Philosophy', icon:'🧠', children:[
    g('brand-language','Język marki',[
      n(4,'first-voice','Named Concepts','Nadawaj własnym ideom krótkie nazwy, aby można było je zapamiętać i przekazywać dalej.',[
        'First Voice: najpierw użyj języka, potem go udoskonalaj.','Z czasem nazywaj metody słuchania, natural English, poprawiania błędów, rozmowy i contextual translation.'
      ],{example:'First Voice — użyj głosu od pierwszego dnia.',related:['core-belief','worldbuilding-framework']}),
      n(4,'redefine-terms','Redefine Terms','Popularne słowa bywają puste — nadaj im własne, precyzyjne znaczenie.',[
        'Fluency nie musi znaczyć „bez błędów”.','Fluency może oznaczać skuteczne przekazywanie myśli bez ciągłego zatrzymywania komunikacji.'
      ],{related:['worldbuilding-framework']})
    ]),
    g('worldbuilding','World Building',[
      n(5,'worldbuilding-framework','7 elementów świata marki','Marka jest spójnym światem idei, ludzi, miejsc, historii i wartości — nie tylko serią lekcji.',[],{kind:'framework',steps:['Named concepts','Redefined terms','Weaknesses','Characters & Setting','Interests & Values','Lore & Legends','Common Enemies'],related:['first-voice','authenticity']}),
      n(5,'weaknesses','Weaknesses','Pokazuj rozwój i rozróżniaj trzy typy słabości.',[
        'Flaw: coś możliwego do poprawienia.','Limitation: coś, czego nie musisz zmieniać, ale możesz się dostosować.','Cost: cena świadomie podjętej decyzji.'
      ]),
      n(5,'characters-setting','Characters & Setting','Widz poznaje Ciebie, zespół, znajomych, miejsca, szkołę, studio, Chiny i podróże.'),
      n(5,'interests-values','Interests & Values','Nie jesteś tylko „panem od angielskiego”. Pokazujesz prawdziwe zainteresowania i wartości.'),
      n(5,'lore-legends','Lore & Legends','Buduj pamięć marki przez historie pierwszych uczniów, filmu, porażki, przeprowadzki, produktu, pracownika i problemów firmy.'),
      n(5,'common-enemies','Common Enemies','Wskazuj idee, z którymi się nie zgadzasz, ale nie buduj personalnych wojen.',[],{principle:'Attack the argument, never the person',related:['things-to-avoid']})
    ]),
    g('brand-trust','Autentyczność i reputacja',[
      n(74,'partnerships-reputation','Partnerships & Reputation','Każde collaboration, podcast, marka i sponsor staje się elementem Twojej reputacji.',[],{related:['brand-deal-filter','podcasts']}),
      n(75,'brand-deal-filter','Brand Deal Filter','Pieniądze nie rekompensują utraty zaufania.',[],{kind:'checklist',action:['Czy sam bym tego używał?','Czy produkt jest dobry?','Czy pomaga ideal customers?','Czy pasuje do misji?','Czy będę zadowolony z tej współpracy za 10–30 lat?'],principle:'If not: don’t take the money',related:['decision-filter','partnerships-reputation']}),
      n(76,'podcasts','Podcasts','Wybieraj podcasty z dobrą reputacją, właściwą widownią i przestrzenią na rozwinięcie filozofii. Nie idź wszędzie tylko po exposure.'),
      n(77,'dont-chase-trends','Don’t Chase Trend Topics','Trend może być sposobem dostarczenia treści, ale nie powinien zmieniać rdzenia niszy.',[],{principle:'Trend ≠ Strategy',related:['content-system','things-to-avoid']}),
      n(78,'authenticity','Authenticity','Nie udawaj eksperta. Status komunikuj zgodnie z rzeczywistością.',[
        'Jeśli się uczysz: „Uczę się tego i pokażę, jak to robię”.','Jeśli masz doświadczenie: „Pracowałem nad tym przez X czasu. Oto czego się nauczyłem”.'
      ],{related:['have-you-done-it','honest-ceo']}),
      n(79,'have-you-done-it','Have You Done It?','Przed uczeniem pytaj, czy masz podstawę, by to mówić: doświadczenie, badania, wyniki, eksperyment lub konkretne źródła.',[],{action:['Nazwij rodzaj dowodu.','Oddzielaj doświadczenie od opinii.','Nie wyolbrzymiaj statusu.'],related:['authenticity','data-system']}),
      n(103,'things-to-avoid','Things to Avoid','Chroń misję i trust przed krótkoterminową uwagą.',[
        'Nie wyśmiewaj ludzi ani nie atakuj nazwisk.','Nie udawaj eksperta i nie polecaj śmieci.','Nie goń każdej mody i nie patrz tylko na followers.','Nie micromanage’uj, nie zabijaj eksperymentów, nie ignoruj danych i nie pozwól, by dane zabiły empatię.'
      ],{principle:'Trust is more expensive than a one-off sponsor',related:['brand-deal-filter','ceo-philosophy']})
    ])
  ]},

  { id:'content', title:'Content', icon:'📺', children:[
    g('content-strategy','Strategia contentu',[
      n(6,'content-system','Content System','Buduj mastery sekwencyjnie: primary content na Douyin, ekstrakcja na WeChat, później kolejne platformy.',[
        'Primary: Douyin — oryginalny content.','Secondary: WeChat — najlepsza wiedza wyciągnięta z primary content.','Później: Bilibili, YouTube, Instagram.'
      ],{principle:'One platform at a time',related:['wechat-extraction','channel-managers']}),
      n(7,'content-mix','Content Mix','Mieszanka treści zmienia się wraz ze skalą marki.',[],{kind:'framework',ratios:[{label:'Deep Content',value:75,note:'główna ścieżka problemów'},{label:'Niche / Adjacent',value:20,note:'problemy dodatkowe'},{label:'Personal',value:5,note:'vlogi i świat marki'}],bullets:['Przy ogromnej marce proporcja może ewoluować do 65% core, 25% wide niche i 10% personal.'],related:['wide-niche']}),
      n(8,'innovation-70-20-10','70 / 20 / 10 Innovation','Portfel contentu łączy sprawdzone formaty z kontrolowanym eksperymentem.',[
        'Innovation Days: kilka dni miesięcznie przeznacz głównie na 10%; błędy są wtedy częścią zadania.'
      ],{kind:'framework',ratios:[{label:'Sprawdzone',value:70,note:'to, co już działa'},{label:'Jedna zmiana',value:20,note:'hook, lokalizacja, długość, storytelling lub editing'},{label:'Eksperyment',value:10,note:'nowe formaty, serie, technologie i style'}],related:['innovation-day','failure-culture']}),
      n(19,'long-form-authority','Long-form Authority Content','Stwórz materiał 1–2 godziny lub później książkę, która przedstawia większość filozofii i szybko wdraża nową osobę w to, w co wierzysz.')
    ]),
    g('content-formats','Format i dostarczanie',[
      n(9,'english-content-format','Format English Contentu','Lekcja prowadzi widza od konkretnego języka do aktywnego użycia.',[
        'Word → Collocation → Situation → Challenge → Speak.','Real English: stress, rhythm, linking, reductions i intonation.','Chinese → Natural English; Common Mistake; Role-play; Real-life English; Level Up; Repeat & Apply.'
      ],{kind:'framework',steps:['Word','Collocation','Situation','Challenge','Speak','Real English','Apply'],related:['app-core-loop']}),
      n(10,'wrapping-paper','Wrapping Paper','Dobry pomysł może umrzeć przez złe opakowanie. Analizuj tytuł, thumbnail, opis, hashtags, pierwsze sekundy i otoczenie wizualne.',[
        'Thumbnail Library: zapisuj miniatury, które zatrzymały uwagę.','Nie kopiuj 1:1 — pytaj, dlaczego je zauważyłeś.'
      ],{action:['Zapisz inspirację.','Nazwij mechanizm uwagi.','Przełóż mechanizm na własną markę.']}),
      n(11,'video-structure','Struktura filmu','Przed nagraniem nazwij temat, powód, dla którego widz ma słuchać, problem oraz wartość w pierwszych sekundach.',[],{kind:'framework',steps:['Intro','Content','Story / Example','Tactic','Application'],principle:'Value fast — powiedz główną ideę szybko, potem ją wyjaśnij.'}),
      n(12,'wechat-extraction','WeChat Extraction','Z dobrego filmu wyciągnij jeden samodzielny Eureka Moment: mocną obserwację i krótkie wyjaśnienie.',[],{related:['content-system']}),
      n(13,'first-three-videos','Pierwsze 3 filmy','Trzy filmy ustanawiają historię, pozycjonowanie i zakres eksperymentu.',[
        'Film 1 — Introduction: wielki krok, 3–5 momentów życia, filozofia, lekcja i grupa docelowa.','Film 2 — Positioning: mówienie od pierwszego dnia; speaking, listening, natural language i accuracy over time.','Film 3 — Experimental: ta sama misja w nowym delivery; what I like creating × what audience likes consuming.'
      ],{kind:'roadmap',steps:['Introduction','Positioning','Experimental']}),
      n(21,'studio','Studio','Fizyczne studio może mieć sceny: biurko edukacyjne, coffee shop, classroom, podcast, standing explanation, green screen i role-play room.'),
      n(25,'experimental-accounts','Experimental Accounts','Konto testowe pozwala publikować wiele eksperymentów. Gdy coś zaczyna działać, przenieś ideę do głównego systemu.',[],{related:['innovation-70-20-10']})
    ]),
    g('content-learning','Pomiar i nauka',[
      n(14,'content-review','Watch Your Videos','Po publikacji oglądaj własny materiał jak widz.',[],{kind:'checklist',action:['Gdzie się nudzę?','Gdzie mówię za długo?','Kiedy pojawia się wartość?','Co mogę usunąć?','Co powinienem pokazać zamiast powiedzieć?','Gdzie użytkownik odpada?','Co powinno być wcześniej?'],related:['data-system','ninety-day-review']}),
      n(15,'data-system','Data System','Mierz zachowanie i jakość dopasowania, nie tylko zasięg.',[
        'Views, watch time, retention, comments, saves, shares i conversion.','Sprawdzaj, kto ogląda i jaki problem reprezentują komentarze.','Quality oznacza przede wszystkim: czy to jest to, czego właściwi ludzie potrzebują.'
      ],{principle:'Message > Camera',related:['customer-first','results-visibility']}),
      n(16,'ninety-day-review','90-Day Review','Co 90 dni oddziel rzeczy działające, wymagające poprawy, zbędne i jeszcze niesprawdzone.',[],{kind:'framework',steps:['Continue','Improve','Stop','Experiment'],action:['Co działa?','Co ma potencjał, ale wymaga poprawy?','Czego ludzie nie potrzebują?','Czego jeszcze nie spróbowaliśmy?']}),
      n(81,'free-value','Free Value','Darmowy content nie jest tylko reklamą „prawdziwego” produktu. Content sam jest produktem i musi stale pomagać ludziom.',[],{principle:'Be useful before charismatic',related:['monetization-ladder']})
    ])
  ]},

  { id:'growth', title:'Audience Growth', icon:'📈', children:[
    g('growth-stages','Etapy wzrostu',[
      n(17,'zero-to-100k','0 → 100K','Etap znajdowania niszy, form delivery i kapitału reputacji.',[
        'Zadania: 3 wartościowe filmy tygodniowo, testowanie delivery, analiza customer comments, trust, usefulness i consistency.','Team: założyciel + doraźni freelancerzy.','KPI: jakościowe komentarze, powroty, wykonane następne kroki, retention.','Unikaj: przedwczesnej monetyzacji Douyin i gonienia vanity metrics.'
      ],{kind:'roadmap',steps:['Niche','Useful content','Trust','Consistency','100K'],related:['free-pdf-test','reputation-capital']}),
      n(17,'reputation-capital','Reputation Capital','Pierwszy okres buduje reputację; nie skupiaj się wtedy przede wszystkim na zarabianiu z Douyin.',[],{related:['zero-to-100k','trust-before-money']}),
      n(17,'free-pdf-test','Free PDF Test','Darmowe rozwiązanie, np. „30 expressions for your first English conversation”, mierzy gotowość do następnego kroku lepiej niż like.',[],{action:['Zaproponuj jedno konkretne rozwiązanie.','Mierz pobranie i wykonanie następnego kroku.','Zapisz pytania odbiorców.'],related:['app-mvp','community']}),
      n(18,'hundred-k-to-1m','100K → 1M','Creator zmienia się w małą organizację medialną i poszerza niszę bez porzucania podstawy.',[
        'Team: mały content team.','Content: core + 3–5 dziedzin powiązanych.','Platformy: primary plus kontrolowana ekspansja.','KPI: repeat audience, authority, conversion, stabilny pipeline.','Unikaj: chaotycznego poszerzania marki.'
      ],{kind:'roadmap',steps:['Creator','Small team','Wide niche','Authority','1M'],related:['wide-niche','content-team']}),
      n(18,'wide-niche','Wide Niche','Dodaj 3–5 obszarów powiązanych, nie odcinając rdzenia.',[
        'Psychology of Language Learning: fear of mistakes, speaking barrier, memory, habits, confidence.','Intercultural Communication: kultura, misunderstandings, pragmatics.','Interpersonal Communication: listening, questions, responding, confidence, conversation.','Communication Without Borders oraz Learning Tools.'
      ],{related:['content-mix']}),
      n(20,'one-m-to-100m','1M → 100M: Media Company','Twórca buduje mini studio i system produkcji medialnej.',[],{kind:'framework',steps:['Ideas','Pre-production','Production','Post-production','Distribution','Data','Improvement'],bullets:['Team: wyspecjalizowane role i managerowie.','KPI: jakość pipeline’u, brand value, product adoption i revenue.','Unikaj: bycia wąskim gardłem każdej publikacji.'],related:['studio','content-team','ceo-role-scale']}),
      n(26,'ten-m-plus','10M+ — Marka większa niż założyciel','Zespół staje się częścią świata marki: prowadzi segmenty, tworzy serie i rozwija specjalizacje. Założyciel reprezentuje misję, ale firma ma własne talenty.',[],{related:['final-company-identity','develop-people']})
    ])
  ]},

  { id:'business', title:'Business & Products', icon:'💰', children:[
    g('product-ladder','Drabina produktów',[
      n(80,'monetization-ladder','Monetization Ladder','Monetyzacja wyrasta z dostarczonej wartości i zaufania, nie z przypadkowej reklamy.',[],{kind:'roadmap',steps:['Free content','Trust','Free resource','Community','Mini-course','App','Premium products','Technology ecosystem'],related:['free-value','community','mini-course','app-mvp']}),
      n(82,'community','Community','WeChat community może służyć do feedbacku, rozmowy, testów, pracy z early adopters i customer research.',[],{related:['free-pdf-test','app-mvp']}),
      n(83,'mini-course','Mini-course','Pierwszy produkt rozwiązuje jeden konkretny problem, np. „Start Speaking English from Day One”.',[],{principle:'One product, one painful problem',related:['monetization-ladder']}),
      n(84,'app-mvp','App MVP','Nie buduj ogromnej aplikacji i dopiero potem nie pytaj, czy ktoś jej chce. Najpierw zbierz dowody.',[],{kind:'framework',steps:['Problem','Evidence','Solution','MVP'],related:['free-pdf-test','product-philosophy','app-core-loop']}),
      n(85,'app-core-loop','App Core Loop','Rdzeń aplikacji odtwarza naturalną pętlę uczenia się przez komunikację.',[],{kind:'framework',steps:['Hear','Understand','Respond','Speak','Feedback','Improve','Speak again'],related:['core-belief','english-content-format']}),
      n(86,'ai-human','AI + Human','Automatyzuj proste elementy, a złożone kieruj do human review. Zwiększaj automatyzację dopiero, gdy jakość na to pozwala.',[],{related:['app-core-loop','privacy']})
    ]),
    g('business-economics-group','Ekonomia i bezpieczeństwo',[
      n(91,'business-economics','Business Economics','Content team powinien z czasem generować customers, brand value, product adoption i revenue — bez wciskania sprzedaży do każdego filmu.',[],{related:['ads-balance','data-system']}),
      n(92,'ads-balance','Ads Balance','Gdy rośnie liczba materiałów sprzedażowych, zwiększ również ilość czystej wartości. Publiczność nie powinna czuć, że wszystko stało się reklamą.',[],{related:['business-economics','free-value']}),
      n(95,'investing-security','Investing & Personal Security','Firma nie może być jedynym filarem bezpieczeństwa. Dbaj o długoterminowe inwestycje, dywersyfikację, cash reserve i ubezpieczenie.'),
      n(96,'insurance','Insurance','Chroń zdrowie, życie, mieszkanie, samochód i odpowiedzialność przed zdarzeniami zdolnymi zniszczyć Cię finansowo.',[],{principle:'Protect against events capable of financially destroying you',related:['investing-security']}),
      n(97,'product-philosophy','Product Philosophy','Nie zakochuj się w rozwiązaniu. Zakochaj się w problemie. Dziś odpowiedzią może być kurs, jutro aplikacja, za 10 lat okulary — misja pozostaje.',[],{principle:'Problem > Solution',related:['communication-without-borders','app-mvp','glasses']})
    ])
  ]},

  { id:'ceo', title:'CEO Communication', icon:'👑', children:[
    g('ceo-speaking','Mówienie jak CEO',[
      n(36,'speak-like-ceo','Speak Like a CEO','Mów z conviction, gdy dane są dobre: „The data shows…” lub „This is the direction we’re taking”. Emocje mogą wspierać ton i storytelling, ale nie zastępują rozumowania.',[],{principle:'Evidence before emotion-driven decisions',related:['data-system','say-less']}),
      n(37,'say-less','Say Less','Im większa odpowiedzialność, tym bardziej Twoje słowa ustawiają działania innych. Przed spotkaniem nazwij jego cel i oczekiwany rezultat.',[],{action:['Po co jestem na tym spotkaniu?','Jaki rezultat ma istnieć po spotkaniu?'],related:['dont-overexplain']}),
      n(38,'ask-better-questions','Ask Better Questions','Nie potrzebujesz wszystkich odpowiedzi. Potrzebujesz pytań prowadzących do odpowiedzi.',[
        'Zamiast tylko „Jak minął dzień?” zapytaj: „Jaki problem teraz najbardziej blokuje Twoją pracę?”.'
      ],{related:['ask-them-first','one-on-ones']}),
      n(39,'dont-overexplain','Don’t Overexplain','Komunikuj: decyzja → powód → stop. Nie dodawaj pięciu argumentów tylko dlatego, że zrobiło się niezręcznie.',[],{kind:'framework',steps:['Decision','Reason','Stop'],related:['say-less']})
    ]),
    g('ceo-honesty','Szczerość i odpowiedzialność',[
      n(31,'youre-wrong','Nie mów „You’re wrong”','Zamiast frontalnego osądu użyj języka wspólnego sprawdzania: „Sprawdźmy jeszcze raz założenia” albo „Możliwe, że inaczej interpretujemy dane”.',[],{related:['arguments','yes-momentum']}),
      n(32,'admit-mistake','Jeżeli Ty się mylisz','Przyznaj szybko: „To był mój błąd” — bez dziesięciominutowej obrony.',[],{related:['honest-ceo','credit']}),
      n(73,'honest-ceo','Honest CEO','Gdy nie wiesz, powiedz „Nie wiem. Sprawdźmy”. Gdy decyzja była błędna, weź za nią odpowiedzialność bez wymówek.',[],{principle:'Honesty creates signal, excuses create noise',related:['authenticity','admit-mistake','lead-by-example']})
    ])
  ]},

  { id:'networking', title:'Networking & Influence', icon:'🤝', children:[
    g('networking-practice','Networking',[
      n(27,'networking-just-start','Networking — Just Start','Nie potrzebujesz perfekcyjnego eventu. Możesz zamówić herbatę i zacząć rozmowę.',[
        'Druga osoba wie coś, czego Ty nie wiesz.','Przeżyła coś, czego Ty nie przeżyłeś.','Może znać osobę, którą powinieneś znać.'
      ],{principle:'Be curious before being impressive'}),
      n(28,'influence-fundament','Influence — Fundament','Nie zaczynaj od pytania „jak przekonać?”. Zacznij od „dlaczego ta osoba tak myśli?”.',[
        'Bądź rzeczywiście zainteresowany ludźmi.','Uśmiechaj się i używaj imienia.','Słuchaj i rozmawiaj o tym, co interesuje rozmówcę.','Spraw, by czuł się ważny — szczerze, bez fałszywych pochlebstw.'
      ],{kind:'checklist',related:['understood-accepted','let-them-talk']}),
      n(29,'specific-praise','Praise','Pochwała jest konkretna, nie sztuczna: „Sposób, w jaki uprościłeś ten problem, naprawdę pomógł zespołowi”.',[],{related:['praise-publicly','say-what-you-like']})
    ]),
    g('conflict','Konflikt i porozumienie',[
      n(30,'arguments','Arguments','Celem sporu nie jest wygrać, lecz osiągnąć najlepszy rezultat i zachować relację.',[],{kind:'checklist',action:['Czy druga osoba ma trochę racji?','Czy rozwiązuję problem, czy bronię ego?','Czy reakcja przybliży tę osobę czy oddali?','Czy argument w ogóle warto wygrywać?'],related:['youre-wrong','yes-momentum']}),
      n(33,'yes-momentum','Yes Momentum','Zacznij negocjowanie od wspólnego gruntu: „Zgadzamy się, że deadline jest trudny?” i „Zgadzamy się, że jakość musi zostać?”. Potem przejdź do rozwiązania.'),
      n(34,'let-them-talk','Niech oni mówią','CEO nie powinien mówić 90% spotkania. Słuchanie dostarcza danych.',[],{principle:'Listening is data collection',related:['ask-better-questions']}),
      n(35,'understood-accepted','Understood & Accepted','Ludzie często nie chcą najpierw rozwiązania. Chcą pewności, że rozumiesz ich problem; dopiero potem łatwiej przyjąć rozwiązanie.',[],{related:['influence-fundament']})
    ])
  ]},

  { id:'leadership', title:'Leadership & Team', icon:'🧑‍🤝‍🧑', children:[
    g('leadership-core','Kultura',[
      n(43,'leadership-principle','Leadership — centralna zasada','Leadership nie jest kontrolą. To tworzenie warunków, w których ludzie mogą wykonywać świetną pracę.',[],{principle:'Leadership is not control',related:['mission-freedom','ownership']}),
      n(44,'people-first','People First','Traktuj zespół jak ludzi, nie zasoby.',[],{kind:'checklist',action:['Jak się masz?','Co Cię blokuje?','Jak mogę Ci pomóc?','Czy czegoś potrzebujesz?'],related:['human-details','burnout']}),
      n(46,'credit','Credit','Gdy projekt odnosi sukces, credit idzie do teamu. Gdy system zawodzi, CEO pyta: „Co musimy poprawić?”.',[],{related:['results-visibility','admit-mistake']}),
      n(50,'failure-culture','Failure Culture','Rozsądny eksperyment, który nie wyszedł, nie jest powodem do zabijania kreatywności.',[],{kind:'checklist',action:['Co sprawdziliśmy?','Czego się nauczyliśmy?','Co zrobimy inaczej?'],related:['courage-creativity','innovation-70-20-10']}),
      n(51,'courage-creativity','Courage → Creativity','Publiczne upokorzenie za błąd wyłącza eksperymentowanie. Bezpieczeństwo rozsądnego eksperymentu uruchamia myślenie.',[],{kind:'framework',steps:['Safety','Courage','Experiment','Learning','Creativity'],related:['failure-culture']}),
      n(67,'be-their-shield','Be Their Shield','Nie pozwalaj, by agresja wobec pracownika stała się normą. Zabierz człowieka na bok i rozwiąż sytuację spokojniej.'),
      n(68,'human-details','Human Details','Gdy ktoś choruje, przeżywa trudny czas lub ważne wydarzenie, firma nie może zachowywać się jak kalkulator. Małe ludzkie gesty budują ogromne zaufanie.',[],{related:['people-first']}),
      n(72,'lead-by-example','Lead by Example','Najmocniejsza kultura powstaje z obserwacji CEO, nie z prezentacji.',[
        'What you do, your team multiplies.','Przyznawanie się do błędów, słuchanie, dotrzymywanie słowa i spokój rozprzestrzeniają się w organizacji.'
      ],{related:['honest-ceo']})
    ]),
    g('feedback','Feedback',[
      n(45,'praise-publicly','Praise Publicly, Correct Privately','Chwal człowieka i jego wkład publicznie, ale problemy omawiaj 1:1, dając możliwość zachowania twarzy.',[
        'Publicznie: „Sarah zrobiła X i dzięki temu uzyskaliśmy Y”.','Prywatnie: nazwij problem, wpływ i następny krok.'
      ],{example:'„Sarah przygotowała nową strukturę filmu i zwiększyła retention.” Problem z jej pracą omawiasz podczas rozmowy 1:1.',related:['specific-praise','feedback-style']}),
      n(47,'feedback-style','Feedback Style','Nie mów „Film jest kiepski”. Powiedz: „Super robota z historią. Przy następnym filmie skróciłbym pierwsze 20 sekund. Ten publikujemy”.',[],{related:['feedback-70-30']}),
      n(48,'feedback-70-30','70 / 30 Feedback','Nie wrzucaj 25 poprawek do jednego filmu. Oddziel poprawki potrzebne teraz od nauki na przyszłość.',[],{kind:'framework',ratios:[{label:'Teraz',value:70,note:'feedback przydatny w bieżącym projekcie'},{label:'Przyszłość',value:30,note:'rozwój następnych projektów'}],related:['feedback-checkpoints','feedback-style']}),
      n(49,'feedback-checkpoints','Feedback Checkpoints','Nie czekaj z feedbackiem do końca projektu — wczesna korekta jest tańsza niż naprawianie całości.',[],{kind:'framework',steps:['Idea / Script','Rough cut','Final'],related:['feedback-70-30']}),
      n(54,'data-not-punishment','Data ≠ Punishment','Danych używaj również do pochwał: nie tylko „tu spadło”, ale też „tu zmiana zadziałała”.',[],{related:['results-visibility','data-system']}),
      n(69,'say-what-you-like','Say What You Like','Nie komunikuj wyłącznie błędów. Nazwij dobre zachowanie i powiedz, że chcesz, aby było kontynuowane.',[],{related:['specific-praise']})
    ]),
    g('ownership-development','Ownership i rozwój',[
      n(52,'ownership','Ownership','Dawaj ludziom obszary odpowiedzialności, a nie tylko polecenia. Ownership buduje odpowiedzialność, confidence, creativity i expertise.',[],{principle:'This is yours',related:['mission-freedom','teach-decisions']}),
      n(53,'results-visibility','Results Visibility','Pokaż ludziom, co zmieniła ich praca: np. nowa struktura intro podniosła retention z X do Y.',[
        'Zadanie „edytuję film” zmienia się w „pomagam tysiącom ludzi zostać dłużej i nauczyć się więcej”.'
      ],{related:['data-not-punishment']}),
      n(55,'teach-decisions','Teach Decision Making','Najwyższy poziom leadershipu to nauczenie ludzi podejmowania dobrych decyzji bez Ciebie.',[],{related:['ask-them-first','ownership']}),
      n(56,'trust-training','If You Don’t Trust Them','Rozwiązaniem braku zaufania nie zawsze jest większa kontrola. Czasem trzeba lepiej szkolić.',[],{principle:'Train better before you control more'}),
      n(57,'ask-them-first','Ask Them First','Gdy pracownik przychodzi z problemem, zanim odpowiesz, zapytaj: „Jak Ty byś to rozwiązał?”. To buduje thinking, confidence i independence.',[],{related:['teach-decisions']}),
      n(58,'learning-by-doing','Learning by Doing','Nie tylko prezentacja „Jak tworzyć dobry film”, ale: stwórz film → przeanalizujmy → poprawmy.',[],{kind:'framework',steps:['Create','Analyze','Improve','Repeat']}),
      n(59,'develop-people','Develop People','Pozwalaj prowadzić prezentacje, projekty, eksperymenty i specjalizacje. Nie każdy musi zostać managerem.',[],{related:['promotion-management']}),
      n(60,'promotion-management','Promotion ≠ Management','Więcej odpowiedzialności nie musi oznaczać zarządzania ludźmi.',[],{kind:'roadmap',steps:['Specialist → Senior → Expert','lub','Specialist → Manager → Director'],related:['develop-people']})
    ]),
    g('team-operating-system','System pracy zespołu',[
      n(61,'innovation-day','Innovation Day','Regularnie oddaj dzień pomysłom zespołu: prezentacje, brainstorm, eksperyment, głosowanie i test.',[],{kind:'framework',steps:['Ideas','Present','Brainstorm','Vote','Test'],related:['innovation-70-20-10']}),
      n(62,'manager-maker-days','Manager Days vs Maker Days','Nie rozbijaj każdego dnia spotkaniami.',[
        'Manager Time: meetings, decisions, reviews.','Maker Time: deep work, scripts, editing, research, product.'
      ],{related:['ceo-time-filter']}),
      n(63,'one-on-ones','1:1 Meetings','Rozmawiaj nie tylko z managerami, ale od czasu do czasu również z ludźmi niżej.',[],{kind:'checklist',action:['Czy wszystko działa?','Czy management pomaga?','Co Ci przeszkadza?','Co powinienem wiedzieć?'],related:['warning-lights']}),
      n(64,'warning-lights','Warning Lights','Nie micromanage’uj, ale obserwuj duże czerwone flagi: unikanie problemów, spadek zaangażowania, chroniczną frustrację, konflikt i brak szczerego feedbacku.',[
        'Jeśli wszyscy mówią CEO wyłącznie „Everything is perfect”, to też może być red flag.'
      ],{related:['one-on-ones','burnout']}),
      n(65,'burnout','Burnout','Ryzyko wypalenia rośnie nie tylko od liczby godzin, lecz także przez brak sensu, niewidoczny rezultat, brak kontroli i sprzeczne cele.',[],{related:['people-first','results-visibility']}),
      n(66,'rest','Rest','Nie wystarczy mówić zespołowi, by odpoczywał. CEO sam musi pokazywać, że odpoczynek jest normalny.',[],{related:['burnout','lead-by-example']}),
      n(70,'mission-freedom','Mission + Freedom','CEO wyznacza What, Why i Constraints; zespół dostaje przestrzeń na How.',[],{kind:'framework',steps:['What','Why','Constraints','Team decides How'],related:['ownership','leadership-principle']}),
      n(71,'creative-constraints','Creative Constraints','Ograniczenie może uruchomić kreatywność, np. film tylko ze scenami z Tobą zmusza do innowacji w montażu, narracji, sound design i pacing.',[],{related:['mission-freedom']})
    ])
  ]},

  { id:'confidence', title:'Confidence & Personal Development', icon:'💪', children:[
    g('confidence-system','System pewności siebie',[
      n(40,'confidence-output','Confidence','Pewność siebie jest wynikiem działania i dowodów, a nie warunkiem rozpoczęcia.',[],{kind:'framework',steps:['Plan','Action','Data','Proof','Confidence'],principle:'Confidence is output, not input',related:['small-exposure','tolerate-emotion']}),
      n(41,'small-exposure','Small Exposure','Stopniuj ekspozycję zamiast czekać, aż strach zniknie.',[],{kind:'roadmap',steps:['60 sekund','5 minut','Część meetingu','Cały meeting','Prezentacja','Większa publiczność','Scena'],related:['confidence-output']}),
      n(42,'tolerate-emotion','Tolerate Emotion','Celem nie jest przestać czuć stres. Celem jest czuć stres i nadal wykonać zadanie.',[],{principle:'Feel it — and act anyway',related:['confidence-output']})
    ])
  ]},

  { id:'company', title:'Company Building', icon:'🏢', children:[
    g('company-structure','Struktura firmy',[
      n(22,'content-team','Content Team','Organizacja contentu rozdziela odpowiedzialność za kierunek, przygotowanie, produkcję, dystrybucję i tempo pracy.',[],{kind:'org',steps:['CEO','Content Manager','Script / Research','Camera','Editors','Graphic Design','Channel Managers','Project Manager'],related:['project-manager','channel-managers']}),
      n(23,'ceo-role-scale','Rola CEO przy dużej skali','CEO nie montuje filmu, nie ustawia każdej lampy i nie pisze każdego opisu.',[
        'Team przygotowuje → CEO czyta najważniejsze rzeczy → nagrywa → team kończy → manager zatwierdza.','Czas CEO staje się coraz bardziej wartościowy.'
      ],{kind:'framework',steps:['Team prepares','CEO reviews essentials','CEO records','Team finishes','Manager approves'],related:['ceo-time-filter']}),
      n(24,'channel-managers','Channel Managers','Każda większa platforma może mieć osobę rozumiejącą jej format, feedback, zachowania użytkowników, retention i distribution.',[],{related:['content-system']}),
      n(87,'freelancer-to-team','From Freelancer to Team','Przed zatrudnieniem rozumiej podstawy pracy danej roli — nie po to, by robić ją lepiej, lecz by realnie oceniać trudność, jakość i deadline’y.',[],{related:['test-before-hiring']}),
      n(88,'test-before-hiring','Test Before Hiring','Zrób jeden realny projekt razem i obserwuj komunikację, jakość, terminowość, reakcję na feedback i thinking.',[],{action:['Wybierz realny, ograniczony projekt.','Ustal kryteria jakości i termin.','Oceń proces współpracy, nie tylko wynik.'],related:['freelancer-to-team']}),
      n(89,'project-manager','Project Manager','Przy większej produkcji PM pilnuje terminów, przepływu pracy, dependencies, workload i przeciążenia ludzi.',[],{related:['content-team','burnout']})
    ]),
    g('company-operating','Operating system firmy',[
      n(90,'weekly-review','Weekly Review','Cotygodniowo zamieniaj wyniki w naukę i następny eksperyment.',[],{kind:'checklist',action:['Co poszło dobrze?','Co poszło źle?','Czego się nauczyliśmy?','Jakie dane się zmieniły?','Co testujemy dalej?'],related:['ninety-day-review']}),
      n(93,'ceo-evolution','CEO Evolution','Rola CEO ewoluuje od wykonawcy do opiekuna misji, systemów i najważniejszych decyzji.',[],{kind:'roadmap',steps:['I do everything','I do + freelancers','Small team','Managers','Leaders manage systems','Mission, strategy, capital, people, culture, big decisions'],related:['business-roadmap','ceo-time-filter']}),
      n(94,'ceo-time-filter','CEO Time Filter','Dla każdego zadania pytaj: „Czy naprawdę CEO musi to zrobić?”. Jeśli nie: delegate, automate albo delete.',[],{kind:'framework',steps:['Must CEO do it?','Delegate','Automate','Delete'],related:['ceo-role-scale','decision-filter']})
    ])
  ]},

  { id:'technology', title:'Technology & Translation', icon:'🤖', children:[
    g('translation-vision','Contextual Translation',[
      n(98,'long-term-technology-roadmap','Long-term Technology Roadmap','Technologia jest kolejnym narzędziem tej samej misji, nie oddzielnym biznesem.',[],{kind:'roadmap',steps:['English education','Personal brand','Learning community','Course','Language app','Communication AI','Contextual translation engine','Phones / Earbuds / Cars','Translation glasses','CWB ecosystem'],related:['communication-without-borders','final-company-identity']}),
      n(99,'glasses','Translation Glasses','Docelowy produkt nie jest gadżetem. Rozwiązuje: „I don’t speak your language, but I still want to understand you”.',[],{kind:'framework',steps:['Speech','Context recognition','Meaning','Translation','Delivery'],related:['product-philosophy','privacy']}),
      n(100,'privacy','Privacy','Im bardziej osobista komunikacja, tym większa odpowiedzialność.',[
        'Minimalizuj zbieranie rozmów.','Preferuj local / on-device processing, gdy możliwe.','Stosuj przejrzyste zasady i kontrolę użytkownika nad danymi.'
      ],{principle:'User controls their communication data',related:['glasses','ai-human']}),
      n(101,'expansion','Expansion','Contextual translation może później działać w glasses, earbuds, mobile, cars, meetings, tourism, hospitality, education i business communication.',[],{related:['long-term-technology-roadmap']})
    ])
  ]},

  { id:'decisions', title:'Decision Principles', icon:'🧭', children:[
    g('decision-tools','Filtry decyzji',[
      n(104,'decision-filter','Decision Filter','Każda duża decyzja przechodzi przez misję, klienta, markę, dowody, ludzi i długi termin.',[],{kind:'checklist',action:['Czy pomaga ludziom się komunikować?','Czy pomaga idealnemu customerowi?','Czy wzmacnia brand?','Czy zwiększa trust?','Co mówią dane?','Jak wpłynie na team?','Czy będę z tego dumny za 30 lat?','Jaki jest opportunity cost?','Czy CEO naprawdę musi to robić?','Czy decyzja jest odwracalna?'],related:['brand-deal-filter','ceo-time-filter']}),
      n(0,'thirty-year-filter','Filtr 30 lat','Przed większą decyzją pytaj: „Czy to jest coś, z czego za 30 lat nadal będę dumny?”. Dotyczy firmy, produktów, partnerstw, sponsorów, contentu, wypowiedzi i traktowania ludzi.',[],{related:['decision-filter','brand-deal-filter']})
    ]),
    g('ceo-philosophy-group','Filozofia CEO',[
      n(105,'ceo-philosophy','Filozofia CEO w jednym systemie','Piętnaście krótkich zasad porządkuje decyzje od misji po eksperymentowanie.',[
        'Mission before ego. Customers before followers. Communication before perfection.','Usefulness before charisma. Trust before quick money. Evidence before emotion-driven decisions.','Questions before assumptions. People before rigid structures. Ownership before micromanagement.','Learning before punishment. Data before guessing.','Experimentation without abandoning the core. Long-term reputation before short-term attention.'
      ],{kind:'framework',steps:['Mission','Customer','Communication','Usefulness','Trust','Evidence','Questions','People','Ownership','Learning','Data','Experimentation','Long-term reputation'],related:['communication-without-borders','things-to-avoid']})
    ])
  ]},
];

export const rootNode: KnowledgeNode = {
  id:'root', title:'Communication Without Borders', icon:'🌍',
  summary:'Pomagać ludziom naprawdę się ze sobą komunikować.',
  principle:'Communication > Perfection', children:categories,
  related:['core-belief','long-term-technology-roadmap','ceo-philosophy']
};

export const flattenNodes = (node: KnowledgeNode, parents: KnowledgeNode[] = []): { node: KnowledgeNode; parents: KnowledgeNode[] }[] => [
  { node, parents }, ...(node.children?.flatMap(child => flattenNodes(child, [...parents, node])) ?? [])
];

export const allNodes = flattenNodes(rootNode);
export const nodeById = new Map(allNodes.map(entry => [entry.node.id, entry]));
