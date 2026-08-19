// Skyro EXT — Oznamy (master-detail)
function AnnouncementsScreen({go,initialId,read,markRead}){
  const [selId,setSelId]=React.useState(initialId||ANNOUNCEMENTS[0].id);
  React.useEffect(()=>{markRead(selId);},[selId]);
  const sel=ANNOUNCEMENTS.find(a=>a.id===selId);
  return <div className="main-inner wide">
    <PageHeader title="Oznamy" sub="Informácie zo školy — od najnovších." back={{to:"/",label:"Prehľad"}} go={go}>
      <span className="card-meta"><span className="mono">{ANNOUNCEMENTS.filter(a=>!read.includes(a.id)).length}</span> neprečítaných</span>
    </PageHeader>
    <div className="row-2" style={{gridTemplateColumns:"minmax(0,352px) minmax(0,1fr)",alignItems:"start"}}>
      <Card className="flush">
        <div className="ann-list">
          {ANNOUNCEMENTS.map(a=>{
            const unread=!read.includes(a.id);
            return <button key={a.id} className={`ann-item ${unread?"unread":""} ${a.id===selId?"is-selected":""}`} onClick={()=>setSelId(a.id)} aria-current={a.id===selId}>
              <span className="ann-icon" style={{background:subjColor(a.c,"tint")}}><Icon name={a.icon} size={16}/></span>
              <span className="ann-body">
                <span className="ann-head">{a.title}{unread&&<span className="unread-dot" aria-label="neprečítané"/>}</span>
                <span className="ann-excerpt">{a.body[0]}</span>
                <span className="ann-meta">{a.author}<time className="mono">{a.time}</time></span>
              </span></button>;
          })}
        </div>
      </Card>
      <Card style={{display:"flex",flexDirection:"column",gap:"var(--space-4)"}}>
        <div style={{display:"flex",gap:"var(--space-3)",alignItems:"center"}}>
          <span className="ann-icon" style={{background:subjColor(sel.c,"tint"),width:"40px",height:"40px"}}><Icon name={sel.icon} size={16}/></span>
          <div><div className="badge tint">{sel.target}</div></div>
          <time className="card-meta mono" style={{marginLeft:"auto"}}>{sel.time}</time>
        </div>
        <h2 className="section-title" style={{textWrap:"pretty"}}>{sel.title}</h2>
        <div style={{display:"flex",alignItems:"center",gap:"var(--space-3)"}}>
          <span className="avatar sm">{sel.author.split(" ").slice(-2).map(w=>w[0]).join("")}</span>
          <span className="card-meta">{sel.author} · {sel.role}</span>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"var(--space-4)",fontSize:"var(--font-size-md)",lineHeight:"var(--line-height-relaxed)",maxWidth:"var(--max-width-content)"}}>
          {sel.body.map((p,i)=><p key={i} style={{textWrap:"pretty"}}>{p}</p>)}
        </div>
        {sel.type==="materials"&&<div><Btn variant="secondary" size="sm" onClick={()=>go("/materialy/webove-technologie/css-layout")}>Otvoriť tematický celok<Icon name="right" size={16}/></Btn></div>}
      </Card>
    </div>
  </div>;
}
Object.assign(window,{AnnouncementsScreen});
