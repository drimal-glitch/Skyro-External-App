// Skyro EXT — Učebné materiály: subject grid, subject detail, unit detail
const YEARS=[{value:"1",label:"1. ročník"},{value:"2",label:"2. ročník (aktuálny)"},{value:"3",label:"3. ročník"}];
const yearNote={"1":"Predchádzajúci ročník — materiály sú otvorené, do priebežného stavu sa nepočítajú.","2":null,"3":"Nasledujúci ročník — materiály sú len na čítanie, lekcie sa otvoria v septembri 2027."};

function MaterialsScreen({go,query}){
  const [year,setYear]=React.useState("2");
  const [q,setQ]=React.useState(query&&query.filter==="nove"?"":"");
  const [loading,setLoading]=React.useState(true);
  React.useEffect(()=>{const t=setTimeout(()=>setLoading(false),400);return()=>clearTimeout(t);},[year]);
  const locked=year==="3";
  const list=SUBJECTS.filter(s=>s.name.toLowerCase().includes(q.trim().toLowerCase()));
  return <div className="main-inner">
    <PageHeader title="Učebné materiály" sub={query&&query.filter==="nove"?"Filtrované na nedávno pridané materiály.":"Predmety, tematické celky a lekcie podľa študijného plánu."} back={{to:"/",label:"Prehľad"}} go={go}>
      <div style={{width:"288px"}}><SearchInput value={q} onChange={setQ} placeholder="Hľadať predmet" aria-label="Hľadať v materiáloch"/></div>
    </PageHeader>
    <TabBar tabs={YEARS} value={year} onChange={y=>{setYear(y);setLoading(true);}}/>
    {yearNote[year]&&<div className="badge info" style={{alignSelf:"flex-start",padding:"var(--space-2) var(--space-3)"}}><Icon name="info" size={16}/>{yearNote[year]}</div>}
    {loading?<div className="subject-grid">{[...Array(6)].map((_,i)=><Card key={i}><Skel w="40px" h="40px" r="var(--border-radius-md)"/><div style={{height:16}}/><Skel w="70%" h={16}/><div style={{height:16}}/><Skel h={8}/></Card>)}</div>
      :list.length===0?<Card><EmptyState icon="search" title="Nič sa nenašlo" body={`Pre „${q}“ nemáme žiadny predmet ani lekciu. Skús kratší výraz.`} action={<Btn variant="quiet" size="sm" onClick={()=>setQ("")}>Zrušiť hľadanie</Btn>}/></Card>
      :<div className="subject-grid">
        {list.map(s=><button key={s.slug} className="subject-card" disabled={locked} title={locked?yearNote["3"]:undefined}
          onClick={()=>!locked&&go(`/materialy/${s.slug}`)}>
          <div style={{display:"flex",alignItems:"center",gap:"var(--space-3)"}}><SubjectChip c={s.c} icon={s.icon}/>
            <StateBadge state={locked?"unavailable":s.state}/></div>
          <div className="subject-name">{s.name}</div>
          <Progress value={locked?0:s.progress} slim label={<span className="mono">{s.done} z {s.lessons} lekcií</span>} right={`${locked?0:s.progress} %`}/>
          {locked&&<span className="reason"><Icon name="lock" size={16}/>Otvorí sa v 3. ročníku</span>}
        </button>)}
      </div>}
  </div>;
}
function SubjectScreen({slug,go}){
  const s=subjectBySlug(slug);
  if(!s)return <div className="main-inner"><EmptyState title="Predmet sa nenašiel" body="Skús sa vrátiť na zoznam predmetov." action={<Btn size="sm" onClick={()=>go("/materialy")}>Na materiály</Btn>}/></div>;
  return <div className="main-inner">
    <PageHeader title={s.name} sub={`${s.units.length} tematických celkov · ${s.lessons} lekcií`} back={{to:"/materialy",label:"Učebné materiály"}} go={go}>
      <StateBadge state={s.state}/>
    </PageHeader>
    <Card className="tight" style={{display:"flex",gap:"var(--space-5)",alignItems:"center"}}>
      <SubjectChip c={s.c} icon={s.icon}/>
      <div style={{flex:1}}><Progress value={s.progress} label="Priebežný stav predmetu" right={`${s.progress} %`}/></div>
      <span className="card-meta mono">{s.done} z {s.lessons} lekcií</span>
    </Card>
    <div className="stack">
      {s.units.map(u=><button key={u.slug} className="rowcard" onClick={()=>go(`/materialy/${s.slug}/${u.slug}`)}>
        <span className="ann-icon" style={{background:subjColor(s.c,"tint"),width:"40px",height:"40px"}}><Icon name="book" size={16}/></span>
        <span style={{flex:1,minWidth:0}}>
          <span style={{display:"flex",alignItems:"center",gap:"var(--space-3)",flexWrap:"wrap"}}>
            <span className="card-title">{u.name}</span><StateBadge state={u.state}/></span>
          <span className="card-meta" style={{display:"block",marginTop:4,textWrap:"pretty"}}>{u.desc}</span>
          <span style={{display:"block",maxWidth:"352px",marginTop:"var(--space-3)"}}>
            <Progress value={Math.round(u.done/u.lessons*100)} slim label={<span className="mono">{u.done} z {u.lessons} lekcií</span>} right={`${Math.round(u.done/u.lessons*100)} %`}/></span>
        </span>
        <span style={{color:"var(--neutral-400)",alignSelf:"center"}}><Icon name="right" size={16}/></span>
      </button>)}
    </div>
  </div>;
}
function UnitScreen({slug,unitSlug,go}){
  const s=subjectBySlug(slug);
  const u=s&&s.units.find(x=>x.slug===unitSlug);
  if(!u)return <div className="main-inner"><EmptyState title="Tematický celok sa nenašiel" body="Vráť sa na predmet a vyber celok zo zoznamu." action={<Btn size="sm" onClick={()=>go(`/materialy/${slug}`)}>Na predmet</Btn>}/></div>;
  const chapters=u.chapters||[{name:"Lekcie",lessons:[...Array(u.lessons)].map((_,i)=>({id:`x${i}`,name:`${u.name} — časť ${i+1}`,min:[45,60,90][i%3],state:i<u.done?"completed":i===u.done?"in-progress":"not-started"}))}];
  const pct=Math.round(u.done/u.lessons*100);
  return <div className="main-inner">
    <div className="crumbs"><a onClick={()=>go("/materialy")} href="#/materialy">Učebné materiály</a><Icon name="right" size={16}/>
      <a onClick={()=>go(`/materialy/${s.slug}`)} href={`#/materialy/${s.slug}`}>{s.name}</a><Icon name="right" size={16}/><span>{u.name}</span></div>
    <PageHeader title={u.name} sub={u.desc} back={{to:`/materialy/${s.slug}`,label:s.name}} go={go}><StateBadge state={u.state}/></PageHeader>
    <Card className="tight" style={{display:"flex",gap:"var(--space-5)",alignItems:"center"}}>
      <div style={{flex:1}}><Progress value={pct} label="Stav celku" right={`${pct} %`}/></div>
      <span className="card-meta mono">{u.done} z {u.lessons} lekcií</span>
    </Card>
    <Card className="flush">
      {chapters.map(ch=><div key={ch.name}>
        <div className="chapter">{ch.name}</div>
        {ch.lessons.map(l=><div className="lesson-row" key={l.id}>
          <Icon name={STATE_META[l.state].icon} size={16} style={{color:l.state==="completed"?"var(--color-status-success)":l.state==="in-progress"?"var(--color-state-in-progress)":"var(--neutral-400)"}}/>
          <span className="nm">{l.name}</span>
          <span className="card-meta mono">{l.min} min</span>
          <StateBadge state={l.state}/>
          <Btn variant={l.state==="in-progress"?"primary":"quiet"} size="sm" onClick={()=>go(`/lekcia/${l.id}`)}>
            {l.state==="completed"?"Zopakovať":l.state==="in-progress"?"Pokračovať":"Začať"}</Btn>
        </div>)}
      </div>)}
    </Card>
    <Card className="tight" style={{display:"flex",gap:"var(--space-3)",alignItems:"flex-start"}}>
      <Icon name="info" size={16} style={{color:"var(--color-status-info)",flex:"0 0 auto",marginTop:4}}/>
      <p className="helptext" style={{fontSize:"var(--font-size-sm)"}}>Kapitoly sú len zoskupenie lekcií — stav a čas učenia sa vedie pri lekcii. V nasledujúcom ročníku sú akcie vypnuté, kým sa ročník neotvorí.</p>
    </Card>
  </div>;
}
Object.assign(window,{MaterialsScreen,SubjectScreen,UnitScreen});
