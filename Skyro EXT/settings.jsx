// Skyro EXT — Nastavenia: Profil, Dochádzka, Kontakty, Aplikácia
const SET_TABS=[{value:"profil",label:"Profil"},{value:"dochadzka",label:"Dochádzka"},{value:"kontakty",label:"Kontakty"},{value:"aplikacia",label:"Aplikácia"}];

function ProfileTab(){
  const [name,setName]=React.useState(STUDENT.name);
  const [phone,setPhone]=React.useState(STUDENT.phone);
  const [saved,setSaved]=React.useState(null);
  const dirty=name!==STUDENT.name||phone!==STUDENT.phone;
  React.useEffect(()=>{if(!saved)return;const t=setTimeout(()=>setSaved(null),2400);return()=>clearTimeout(t);},[saved]);
  return <div className="set-grid">
    <div className="stack" style={{gap:"var(--layout-card-gap)"}}>
      <Card>
        <CardHead title="Údaje, ktoré si spravuješ sám" meta="Zmeny sa uložia až po potvrdení."/>
        <div className="stack" style={{gap:"var(--space-5)"}}>
          <div style={{display:"flex",gap:"var(--space-4)",alignItems:"center"}}>
            <span className="avatar lg">{STUDENT.initials}</span>
            <div className="field" style={{gap:"var(--space-2)"}}>
              <span className="field-label">Profilová fotka</span>
              <div style={{display:"flex",gap:"var(--space-2)"}}>
                <Btn variant="quiet" size="sm"><Icon name="camera" size={16}/>Nahrať fotku</Btn>
                <Btn variant="quiet" size="sm">Odstrániť</Btn></div>
              <span className="field-note">JPG alebo PNG, do 2 MB.</span>
            </div>
          </div>
          <label className="field"><span className="field-label">Meno a priezvisko</span>
            <input className="input" value={name} onChange={e=>setName(e.target.value)}/></label>
          <label className="field"><span className="field-label">Telefónne číslo</span>
            <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} inputMode="tel"/>
            <span className="field-note">Použijeme ho len na pripomienky k skúškam.</span></label>
          <div style={{display:"flex",gap:"var(--space-3)"}}>
            <Btn disabled={!dirty} onClick={()=>setSaved(true)}>Uložiť zmeny</Btn>
            <Btn variant="quiet" disabled={!dirty} onClick={()=>{setName(STUDENT.name);setPhone(STUDENT.phone);}}>Zrušiť</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <CardHead title="Záznamy zo školy" meta="Zapisuje ich škola, upraviť sa nedajú."/>
        <div className="stack" style={{gap:"var(--space-5)"}}>
          {[["Pochvaly","star",2,RECORDS.pochvaly],["Poznámky","note",6,RECORDS.poznamky],["Disciplinárne záznamy","shield",8,RECORDS.disciplinarne]].map(([label,icon,c,items])=>
            <div key={label}>
              <div className="eyebrow" style={{marginBottom:"var(--space-2)"}}>{label}</div>
              {items.length? items.map(r=><div className="rec" key={r.title}>
                  <span className="rec-icon" style={{background:subjColor(c,"tint")}}><Icon name={icon} size={16}/></span>
                  <span><span style={{display:"block",fontSize:"var(--font-size-base)"}}>{r.title}</span>
                    <span className="rec-meta"><time className="mono">{r.meta[0]}</time><span>· {r.meta[1]}</span><span>· {r.meta[2]}</span></span></span>
                </div>)
                : <p className="helptext">Žiadne záznamy.</p>}
            </div>)}
        </div>
      </Card>
    </div>
    <div className="stack" style={{gap:"var(--layout-card-gap)"}}>
      <Card style={{background:"var(--color-bg-tint-subtle)"}}>
        <CardHead title="Údaje zo školy" meta="Prehľad z CMS — meniť ich môže len študijné oddelenie."/>
        <div className="ro-list">
          {[["Ročník",STUDENT.year],["Študijný obor",STUDENT.field],["Rola",STUDENT.role],["Forma úhrady",STUDENT.funding],["Stav platby",STUDENT.payment],["Zdravotné informácie",STUDENT.health]].map(([l,v])=>
            <div className="ro-item" key={l}><span className="ro-label">{l}</span><span className="ro-value">{v}</span></div>)}
        </div>
      </Card>
      <Card className="tight" style={{display:"flex",gap:"var(--space-3)"}}>
        <Icon name="mail" size={16} style={{color:"var(--brand-purple-600)",flex:"0 0 auto",marginTop:4}}/>
        <div><div style={{fontWeight:"var(--font-weight-medium)"}}>{STUDENT.email}</div>
          <p className="helptext">Prihlasovací e-mail sa mení cez študijné oddelenie.</p></div>
      </Card>
    </div>
    {saved&&<Toast>Zmeny uložené</Toast>}
  </div>;
}
function AttendanceTab(){
  const [period,setPeriod]=React.useState("2t");
  const rows=period==="2t"?ATTENDANCE:ATTENDANCE.slice(-3);
  const ok=rows.filter(r=>r.ok);
  const missed=rows.filter(r=>!r.ok);
  const okMin=ok.reduce((s,r)=>s+r.min,0), missMin=missed.reduce((s,r)=>s+r.min,0);
  return <div className="stack" style={{gap:"var(--layout-card-gap)"}}>
    <div className="summary-row">
      <Card className="tight"><div className="metric"><b>{ok.length}</b><span>Odučených blokov</span></div>
        <div className="helptext" style={{marginTop:"var(--space-2)"}}>Čas učenia <span className="mono">{Math.floor(okMin/60)} h {okMin%60||""}</span></div></Card>
      <Card className="tight"><div className="metric"><b style={{color:missed.length?"var(--color-status-warning)":null}}>{missed.length}</b><span>Vymeškaných blokov</span></div>
        <div className="helptext" style={{marginTop:"var(--space-2)"}}>Vymeškaný čas <span className="mono">{missMin} min</span></div></Card>
      <Card className="tight"><div className="metric"><b>{Math.round(ok.length/rows.length*100)} %</b><span>Dodržaný plán</span></div>
        <div style={{marginTop:"var(--space-3)"}}><Progress value={Math.round(ok.length/rows.length*100)} slim/></div></Card>
    </div>
    <Card className="flush">
      <div style={{padding:"var(--card-padding)",display:"flex",alignItems:"center",gap:"var(--space-3)"}}>
        <div className="card-title">Naplánované bloky</div>
        <div style={{marginLeft:"auto"}}><Toggle value={period} onChange={setPeriod} options={[{value:"2t",label:"2 týždne"},{value:"1t",label:"Tento týždeň"}]}/></div>
      </div>
      {rows.length===0?<EmptyState icon="calendar" title="Žiadne záznamy" body="Záznam vznikne po prvom naplánovanom bloku."/>
        :rows.slice().reverse().map((r,i)=><div className="listrow" key={i}>
          <span className="mono card-meta" style={{width:"88px"}}>{r.day}</span>
          <span className="mono card-meta" style={{width:"56px"}}>{r.time}</span>
          <span style={{flex:1,minWidth:0,display:"flex",alignItems:"center",gap:"var(--space-3)"}}>
            <SubjectChip c={r.c} icon={subjectBySlug(r.subject==="Programovanie"?"programovanie":r.subject==="Webové technológie"?"webove-technologie":"matematika").icon} size="sm"/>
            <span style={{minWidth:0}}><span style={{display:"block",fontWeight:"var(--font-weight-medium)"}}>{r.lesson}</span>
              <span className="card-meta" style={{fontSize:"var(--font-size-xs)"}}>{r.subject}</span></span></span>
          <span className="mono card-meta">{r.min} min</span>
          <span className={`badge ${r.ok?"state-completed":"warning"}`}>{r.ok?<><Icon name="check" size={16}/>Odučené</>:<><Icon name="alert" size={16}/>Vymeškané</>}</span>
        </div>)}
    </Card>
  </div>;
}
function ContactsTab(){
  const [tab,setTab]=React.useState("lektori");
  const [q,setQ]=React.useState("");
  const term=q.trim().toLowerCase();
  const lect=LECTURERS.filter(l=>l.name.toLowerCase().includes(term));
  const mates=CLASSMATES.filter(n=>n.toLowerCase().includes(term));
  const empty=(tab==="lektori"?lect:mates).length===0;
  return <Card className="flush">
    <div style={{padding:"var(--card-padding)",display:"flex",alignItems:"center",gap:"var(--space-4)",flexWrap:"wrap"}}>
      <Toggle value={tab} onChange={setTab} options={[{value:"lektori",label:"Lektori"},{value:"spoluziaci",label:"Spolužiaci"}]}/>
      <div style={{width:"256px",marginLeft:"auto"}}><SearchInput value={q} onChange={setQ} placeholder="Hľadať podľa mena" aria-label="Hľadať kontakt"/></div>
    </div>
    {empty?<EmptyState icon="users" title="Nikto sa nenašiel" body={`Pre „${q}“ nemáme kontakt. Skús priezvisko bez diakritiky.`} action={<Btn variant="quiet" size="sm" onClick={()=>setQ("")}>Zrušiť hľadanie</Btn>}/>
      :tab==="lektori"
        ?lect.map(l=><div className="listrow" key={l.email}>
          <span className="avatar sm">{l.name.split(" ").slice(-2).map(w=>w[0]).join("")}</span>
          <span style={{flex:1,minWidth:0}}><span style={{display:"block",fontWeight:"var(--font-weight-medium)"}}>{l.name}</span>
            <span className="card-meta" style={{fontSize:"var(--font-size-xs)"}}>{l.subject}</span></span>
          <a href={`mailto:${l.email}`} className="card-meta" style={{display:"inline-flex",alignItems:"center",gap:"var(--space-2)"}}><Icon name="mail" size={16}/>{l.email}</a>
        </div>)
        :mates.map(n=><div className="listrow" key={n}>
          <span className="avatar sm">{n.split(" ").map(w=>w[0]).join("")}</span>
          <span style={{flex:1,fontWeight:"var(--font-weight-medium)"}}>{n}</span>
          <span className="helptext">Kontaktné údaje spolužiakov škola nezdieľa.</span>
        </div>)}
  </Card>;
}
function AppTab(){
  const [prefs,setPrefs]=React.useState({block:true,missed:true,ann:false});
  const t=k=>setPrefs(p=>({...p,[k]:!p[k]}));
  return <div className="set-grid">
    <Card>
      <CardHead title="Pripomienky" meta="Posielame e-mailom, prípadne aj SMS na uložené číslo."/>
      {[["block","Pripomienka pred naplánovaným blokom","30 minút pred začiatkom bloku."],
        ["missed","Nedokončený blok","Ak blok prejde bez otvorenej lekcie, ozveme sa večer."],
        ["ann","Nový oznam","Inak ich uvidíš na Prehľade pri najbližšom prihlásení."]].map(([k,label,note])=>
        <div className="switchrow" key={k}>
          <div><div style={{fontWeight:"var(--font-weight-medium)"}}>{label}</div><p className="helptext">{note}</p></div>
          <Switch on={prefs[k]} onToggle={()=>t(k)} label={label}/>
        </div>)}
    </Card>
    <Card style={{background:"var(--color-bg-tint-subtle)"}}>
      <CardHead title="O aplikácii"/>
      <div className="ro-list" style={{gridTemplateColumns:"1fr"}}>
        {[["Verzia","2.4.0"],["Prostredie","Skyro CMS · produkcia"],["Posledná synchronizácia obsahu","18. 8. 2026, 6:10"],["Podpora","podpora@skyro.sk"]].map(([l,v])=>
          <div className="ro-item" key={l}><span className="ro-label">{l}</span><span className="ro-value mono" style={{fontSize:"var(--font-size-sm)"}}>{v}</span></div>)}
      </div>
      <p className="helptext" style={{marginTop:"var(--space-4)"}}>Odhlásiť sa môžeš kedykoľvek — cez profil dole v ľavom paneli.</p>
    </Card>
  </div>;
}
function SettingsScreen({tab,go}){
  return <div className="main-inner">
    <PageHeader title="Nastavenia" sub="Profil, dochádzka, kontakty a správa aplikácie." back={{to:"/",label:"Prehľad"}} go={go}/>
    <TabBar tabs={SET_TABS} value={tab} onChange={v=>go(`/nastavenia/${v}`)}/>
    {tab==="profil"&&<ProfileTab/>}
    {tab==="dochadzka"&&<AttendanceTab/>}
    {tab==="kontakty"&&<ContactsTab/>}
    {tab==="aplikacia"&&<AppTab/>}
  </div>;
}
Object.assign(window,{SettingsScreen});
