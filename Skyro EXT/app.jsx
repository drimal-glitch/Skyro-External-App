// Skyro EXT — router + app state
function parseHash(){
  const raw=(location.hash||"#/").replace(/^#/,"");
  const [path,qs]=raw.split("?");
  const query={};
  new URLSearchParams(qs||"").forEach((v,k)=>{query[k]=v;});
  return {path:path||"/",query};
}
const activeNav=p=>p.startsWith("/materialy")||p.startsWith("/lekcia")?"materialy":p.startsWith("/nastavenia")?"nastavenia":"prehlad";
const AUTH=p=>p==="/login"||p.startsWith("/login/")||p.startsWith("/reset");

function App(){
  const [route,setRoute]=React.useState(parseHash());
  const [plan,setPlan]=React.useState(SAVED_PLAN);
  const [read,setRead]=React.useState(ANNOUNCEMENTS.filter(a=>!a.unread).map(a=>a.id));
  const [exitTo,setExitTo]=React.useState(null);
  const [lessonReset,setLessonReset]=React.useState(false);
  React.useEffect(()=>{
    const h=()=>{setRoute(parseHash());window.scrollTo(0,0);};
    window.addEventListener("hashchange",h);return()=>window.removeEventListener("hashchange",h);
  },[]);
  const nav=to=>{location.hash="#"+to;};
  const inLesson=route.path.startsWith("/lekcia");
  const go=to=>{
    if(inLesson&&!to.startsWith("/lekcia")){setExitTo(to);return;}
    nav(to);
  };
  const markRead=id=>setRead(r=>r.includes(id)?r:[...r,id]);
  const {path,query}=route;
  const seg=path.split("/").filter(Boolean);

  if(AUTH(path)){
    if(path==="/login")return <LoginScreen go={nav}/>;
    if(path==="/login/invalid")return <LoginScreen go={nav} variant="invalid"/>;
    if(path==="/login/unsupported")return <LoginScreen go={nav} variant="unsupported"/>;
    return <ResetScreen go={nav} step={seg[1]}/>;
  }
  let screen;
  if(path==="/")screen=<Dashboard plan={plan} go={go} openAnnouncement={id=>{markRead(id);nav(`/oznamy/${id}`);}}/>;
  else if(path==="/plan")screen=<PlanScreen plan={plan} setPlan={setPlan} go={go}/>;
  else if(seg[0]==="oznamy")screen=<AnnouncementsScreen go={go} initialId={seg[1]} read={read} markRead={markRead}/>;
  else if(seg[0]==="materialy"&&seg.length===1)screen=<MaterialsScreen go={go} query={query}/>;
  else if(seg[0]==="materialy"&&seg.length===2)screen=<SubjectScreen slug={seg[1]} go={go}/>;
  else if(seg[0]==="materialy"&&seg.length===3)screen=<UnitScreen slug={seg[1]} unitSlug={seg[2]} go={go}/>;
  else if(seg[0]==="lekcia")screen=<LessonScreen go={go} reset={lessonReset} clearReset={()=>setLessonReset(false)}/>;
  else if(seg[0]==="nastavenia")screen=<SettingsScreen tab={seg[1]||"profil"} go={go}/>;
  else screen=<div className="main-inner"><EmptyState icon="search" title="Táto stránka neexistuje" body="Odkaz možno zostarol. Vráť sa na Prehľad a skús to odtiaľ." action={<Btn size="sm" onClick={()=>go("/")}>Na Prehľad</Btn>}/></div>;

  return <div className="app">
    <Sidebar active={activeNav(path)} go={go}/>
    <main className="main">{inLesson?<div className="main-inner flush">{screen}</div>:screen}</main>
    {exitTo&&<Dialog title="Odísť z lekcie?" confirm="Odísť z lekcie" cancel="Zostať" onCancel={()=>setExitTo(null)}
      onConfirm={()=>{const to=exitTo;setExitTo(null);setLessonReset(true);nav(to);}}>
      <p>Materiál aj tvoj postup zostávajú uložené. Konverzácia s AI Tutorom sa po 30 minútach nečinnosti uzavrie a lekcia začne novou otázkou.</p>
    </Dialog>}
  </div>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
