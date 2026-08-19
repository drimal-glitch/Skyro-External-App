// Skyro EXT — Prehľad (dashboard)
function QuickActions({go}){
  return <div className="quick-row">
    <Tile icon="calendar" c={4} name="Kalendár" meta="Týždenný plán a bloky" onClick={()=>go("/plan")}/>
    <Tile icon="tasks" c={2} name="Zadania" meta="Nové materiály · 3" onClick={()=>go("/materialy?filter=nove")}/>
    <Tile icon="users" c={6} name="Kontakty" meta="Lektori a spolužiaci" onClick={()=>go("/nastavenia/kontakty")}/>
  </div>;
}
function HeroContinue({go}){
  const k=CONTINUE;
  return <section className="hero">
    <div className="hero-subject"><SubjectChip c={k.c} icon={k.icon}/>
      <div style={{minWidth:0}}>
        <div className="hero-unit">{k.subject}</div>
        <h2 className="hero-title">{k.lesson}</h2>
      </div></div>
    <div className="hero-prog">
      <Progress value={k.progress} inverse/>
      <div className="hero-prog-meta"><span>časť {k.section} z {k.sections}</span><span className="mono">zostáva {k.left} min</span></div>
    </div>
    <div className="hero-foot">
      <Btn variant="onDark" onClick={()=>go(`/lekcia/${k.lessonId}`)}><Icon name="play" size={16}/>Pokračovať</Btn>
      <span className="hero-when">dnes <span className="mono">18:00</span></span>
    </div>
    <ul className="hero-outline">
      {k.outline.map(s=><li key={s.n} className={`ho-row is-${s.state}`}>
        <Icon name={STATE_META[s.state].icon} size={16}/>
        <span className="ho-name">{s.n}</span>
        <span className="mono ho-min">{s.min} min</span>
      </li>)}
    </ul>
    <div className="hero-next">Potom: {k.next.name} · <span className="mono">{k.next.day} {k.next.time}</span></div>
  </section>;
}
function HeroNoPlan({go}){
  return <section className="hero">
    <div className="eyebrow">Začni týždňom</div>
    <div className="hero-title" style={{fontSize:"var(--font-size-2xl)",maxWidth:"22ch"}}>Na tento týždeň nemáš žiadny blok</div>
    <p style={{color:"var(--hero-text-muted)",maxWidth:"38ch",textWrap:"pretty"}}>Rozvrhni si čas, ktorý ti vyhovuje — lekcie do blokov doplníme podľa študijného plánu.</p>
    <div className="hero-foot"><Btn variant="onDark" onClick={()=>go("/plan")}><Icon name="plus" size={16}/>Naplánovať týždeň</Btn>
      <span className="hero-meta">Stačí pár minút</span></div>
  </section>;
}
function WeekPreview({plan,go}){
  const total=plan.reduce((s,b)=>s+b.min,0);
  return <Card className="tight" style={{display:"flex",flexDirection:"column",gap:"var(--space-4)"}}>
    <CardHead title="Môj týždeň" meta={<span>18. – 24. augusta</span>}>
      <Btn variant="quiet" size="sm" onClick={()=>go("/plan")}><Icon name="pen" size={16}/>Upraviť plán</Btn>
    </CardHead>
    {plan.length===0
      ? <EmptyState icon="calendar" title="Týždeň je zatiaľ prázdny" body="Naplánuj si bloky a lekcie sa do nich doplnia samé." action={<Btn size="sm" onClick={()=>go("/plan")}><Icon name="plus" size={16}/>Naplánovať</Btn>}/>
      : <>
        <div className="week-preview">
          {DAYS.map((d,i)=>{
            const blocks=plan.filter(b=>b.day===i).sort((a,b)=>a.hour-b.hour);
            return <div className="wp-day" key={d}>
              <div className={`wp-name ${i===TODAY?"today":""}`}>{d}</div>
              <div className={`wp-col ${i===TODAY?"is-today":""}`}>
                {blocks.map(b=><div key={b.id} className={`wp-block ${b.done?"done":""}`} style={{background:b.c?subjColor(b.c,"tint"):"var(--subject-none-tint)",minHeight:`${Math.round(b.min*0.42)}px`,border:b.c?null:"1px dashed var(--subject-none-edge)"}} title={`${b.lesson||"Vyhradený čas"} · ${DAYS[b.day]} ${b.hour}:00 · ${b.min} min`}>
                  <span className="t">{b.hour}:00</span>
                  <span className="bi">{b.done?<Icon name="check" size={16}/>:b.c?<Icon name={subjectBySlug(b.subject).icon} size={16}/>:<Icon name="clock" size={16}/>}</span></div>)}
              </div></div>;
          })}
        </div>
        <div className="legend">
          {[...new Set(plan.filter(b=>b.subject).map(b=>b.subject))].map(s=>{const su=subjectBySlug(s);return <span key={s}><i style={{background:subjColor(su.c,"tint")}}/>{su.name}</span>;})}
          {plan.some(b=>!b.subject)&&<span><i style={{background:"var(--subject-none-tint)",border:"1px dashed var(--subject-none-edge)"}}/>Vyhradený čas</span>}
        </div>
        <div className="week-foot">
          <span className="card-meta">Naplánovaný čas <b className="mono" style={{color:"var(--color-text-primary)"}}>{Math.floor(total/60)} h {total%60?`${total%60} min`:""}</b></span>
          <span className="card-meta"><span className="mono">{plan.filter(b=>b.done).length}</span> z <span className="mono">{plan.length}</span> blokov splnených</span>
        </div>
      </>}
  </Card>;
}
function AnnouncementsBlock({items,go,onOpen}){
  return <Card className="flush" style={{display:"flex",flexDirection:"column"}}>
    <div style={{padding:"var(--card-padding) var(--card-padding) 0"}}>
      <CardHead title="Oznamy" meta={<span><span className="mono">2</span> neprečítané</span>}>
        <button className="btn btn-quiet sm" onClick={()=>go("/oznamy")}>Všetky<Icon name="right" size={16}/></button>
      </CardHead></div>
    <div className="ann-list">
      {items.slice(0,3).map(a=><button key={a.id} className={`ann-item ${a.unread?"unread":""}`} onClick={()=>onOpen(a.id)}>
        <span className="ann-icon" style={{background:subjColor(a.c,"tint")}}><Icon name={a.icon} size={16}/></span>
        <span className="ann-body">
          <span className="ann-head">{a.title}{a.unread&&<span className="unread-dot" aria-label="neprečítané"/>}</span>
          <span className="ann-excerpt">{a.body[0]}</span>
          <span className="ann-meta">{a.author} · {a.role}<time className="mono">{a.time}</time></span>
        </span></button>)}
    </div>
  </Card>;
}
function ActivityChart(){
  const [period,setPeriod]=React.useState("now");
  const data=CHART[period];
  const max=Math.max(120,...data.values);
  const total=data.values.reduce((a,b)=>a+b,0);
  const hasData=total>0;
  return <Card className="tight">
    <CardHead title="Týždenná aktivita" meta={<span>Čas učenia <b className="mono" style={{color:"var(--color-text-primary)"}}>{Math.floor(total/60)} h {total%60?`${total%60} min`:""}</b></span>}>
      <Toggle value={period} onChange={setPeriod} options={[{value:"now",label:"Tento"},{value:"prev",label:"Minulý"}]}/>
    </CardHead>
    {hasData?<>
      <div className="chart">
        {data.values.map((v,i)=><div className="chart-col" key={i}>
          <span className="chart-val">{v?v:""}</span>
          <div className={`chart-bar ${v?"":"zero"}`} style={{height:v?`${Math.max(6,(v/max)*100)}%`:"6px"}} title={`${DAYS[i]}: ${v} min`}/>
        </div>)}
      </div>
      <div className="chart" style={{height:"auto",padding:0,marginTop:"var(--space-2)"}}>
        {DAYS.map((d,i)=><div className="chart-col" key={d} style={{height:"auto"}}><span className={`chart-axis ${period==="now"&&i===TODAY?"":""}`} style={period==="now"&&i===TODAY?{color:"var(--color-accent-primary)"}:null}>{d}</span></div>)}
      </div>
      <p className="helptext" style={{marginTop:"var(--space-4)"}}>Meria sa čistý čas s otvorenou lekciou.</p>
    </>:<EmptyState icon="chart" title="Za tento týždeň zatiaľ nič" body="Prvý dokončený blok sa tu objaví hneď po zatvorení lekcie."/>}
  </Card>;
}
function DashSkeleton(){
  return <>
    <div className="quick-row">{[0,1,2].map(i=><Card key={i} className="tight" style={{display:"flex",gap:"var(--space-3)",alignItems:"center"}}><Skel w="40px" h="40px" r="var(--border-radius-md)"/><div style={{flex:1}}><Skel w="55%" h={16}/><div style={{height:8}}/><Skel w="35%" h={8}/></div></Card>)}</div>
    <div className="row-2"><Card style={{height:"216px"}}><Skel w="40%" h={16}/><div style={{height:16}}/><Skel w="70%" h={24}/><div style={{height:24}}/><Skel w="100%" h={8}/><div style={{height:32}}/><Skel w="144px" h={40} r="var(--border-radius-md)"/></Card>
      <Card style={{height:"216px"}}><Skel w="30%" h={16}/><div style={{height:24}}/><div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8}}>{[...Array(7)].map((_,i)=><Skel key={i} h="88px" r="var(--border-radius-sm)"/>)}</div></Card></div>
    <div className="row-2"><Card style={{height:"176px"}}><Skel w="25%" h={16}/><div style={{height:24}}/><Skel h={40}/><div style={{height:16}}/><Skel h={40}/></Card><Card style={{height:"176px"}}><Skel w="35%" h={16}/><div style={{height:24}}/><Skel h={80}/></Card></div>
  </>;
}
function Dashboard({plan,go,openAnnouncement}){
  const [loading,setLoading]=React.useState(true);
  React.useEffect(()=>{const t=setTimeout(()=>setLoading(false),550);return()=>clearTimeout(t);},[]);
  return <div className="main-inner">
    <DashHeader go={go} onBell={()=>go("/oznamy")}/>
    {loading?<DashSkeleton/>:<>
      <QuickActions go={go}/>
      <div className="row-2">{plan.length?<HeroContinue go={go}/>:<HeroNoPlan go={go}/>}<WeekPreview plan={plan} go={go}/></div>
      <div className="row-2"><AnnouncementsBlock items={ANNOUNCEMENTS} go={go} onOpen={openAnnouncement}/><ActivityChart/></div>
    </>}
  </div>;
}
Object.assign(window,{Dashboard,QuickActions,HeroContinue,WeekPreview,ActivityChart,AnnouncementsBlock});
