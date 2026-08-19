// Skyro EXT — app shell + surface primitives
const {useState,useRef,useEffect,useLayoutEffect}=React;

const STATE_META={
  "not-started":{label:"Nezačaté",icon:"circle"},
  "in-progress":{label:"Prebieha",icon:"halfCircle"},
  "completed":{label:"Dokončené",icon:"checkCircle"},
  "unavailable":{label:"Nedostupné",icon:"lock"},
};
function StateBadge({state,size=13}){
  const m=STATE_META[state]||STATE_META["not-started"];
  return <span className={`badge state-${state}`}><Icon name={m.icon} size={size}/>{m.label}</span>;
}
function Card({children,className="",...rest}){return <div className={`card ${className}`} {...rest}>{children}</div>;}
function CardHead({title,meta,children}){
  return <div className="card-head"><div><div className="card-title">{title}</div>{meta&&<div className="card-meta">{meta}</div>}</div>{children&&<div className="spacer" style={{display:"flex",alignItems:"center",gap:"var(--space-3)"}}>{children}</div>}</div>;
}
function Btn({variant="primary",size,children,className="",...rest}){
  return <button className={`btn btn-${variant} ${size==="sm"?"sm":""} ${className}`} {...rest}>{children}</button>;
}
function Progress({value,inverse,slim,label,right}){
  return <div>{(label||right)&&<div className="progress-row"><span>{label}</span><span className="mono">{right}</span></div>}
    <div className={`progress ${inverse?"on-dark":""} ${slim?"slim":""}`} role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"><span style={{width:`${value}%`}}/></div></div>;
}
function SubjectChip({c,icon,size="md"}){
  return <span className={`subject-chip ${size==="sm"?"sm":""}`} style={{background:c?subjColor(c,"icon"):"var(--subject-none-icon)"}}><Icon name={icon} size={size==="sm"?16:20}/></span>;
}
function Toggle({options,value,onChange}){
  return <div className="toggle" role="tablist">{options.map(o=>
    <button key={o.value} role="tab" aria-selected={value===o.value} className={value===o.value?"is-active":""} onClick={()=>onChange(o.value)}>{o.label}</button>)}</div>;
}
function TabBar({tabs,value,onChange}){
  return <div className="tabbar" role="tablist">{tabs.map(t=>
    <button key={t.value} role="tab" aria-selected={value===t.value} disabled={t.disabled} title={t.reason||undefined}
      className={`tab ${value===t.value?"is-active":""}`} onClick={()=>!t.disabled&&onChange(t.value)}>{t.label}</button>)}</div>;
}
function SearchInput({value,onChange,placeholder,...rest}){
  return <label className="input-icon"><Icon name="search" size={16}/><input className="input" value={value} placeholder={placeholder} onChange={e=>onChange(e.target.value)} {...rest}/></label>;
}
function Switch({on,onToggle,label}){
  return <button role="switch" aria-checked={on} aria-label={label} className={`switch ${on?"on":""}`} onClick={onToggle}/>;
}
function EmptyState({icon="inbox",title,body,action}){
  return <div className="empty"><Icon name={icon} size={32} strokeWidth={1.5}/><div className="empty-title">{title}</div><div className="empty-body">{body}</div>{action}</div>;
}
function Dialog({title,children,confirm,cancel,onConfirm,onCancel,danger}){
  const ref=useRef(null);
  useEffect(()=>{ref.current&&ref.current.focus();const k=e=>{if(e.key==="Escape")onCancel();};window.addEventListener("keydown",k);return()=>window.removeEventListener("keydown",k);},[]);
  return <div className="scrim" onClick={e=>e.target===e.currentTarget&&onCancel()}>
    <div className="dialog" role="dialog" aria-modal="true" aria-label={title}>
      <h3 tabIndex={-1} ref={ref}>{title}</h3><div style={{color:"var(--color-text-secondary)"}}>{children}</div>
      <div className="dialog-actions"><Btn variant="quiet" onClick={onCancel}>{cancel||"Zrušiť"}</Btn><Btn variant={danger?"primary":"primary"} onClick={onConfirm}>{confirm||"Potvrdiť"}</Btn></div>
    </div></div>;
}
function Toast({children}){return <div className="toast"><Icon name="check" size={16}/>{children}</div>;}
function Skel({w="100%",h=14,r,style}){return <div className="skel" style={{width:w,height:h,borderRadius:r,...style}}/>;}

const NAV=[
  {id:"prehlad",label:"Prehľad",icon:"home",route:"/"},
  {id:"chat",label:"Chat",icon:"chat",disabled:true,reason:"Vzdelávací asistent sa pripravuje. Do jeho spustenia sa otázky pýtajte AI Tutora priamo v lekcii."},
  {id:"materialy",label:"Učebné materiály",icon:"book",route:"/materialy"},
  {id:"pokrok",label:"Pokrok",icon:"chart",disabled:true,reason:"Modul Pokrok sa pripravuje. Priebežný stav zatiaľ nájdete pri každom predmete a v grafe na Prehľade."},
  {id:"nastavenia",label:"Nastavenia",icon:"cog",route:"/nastavenia/profil"},
];
function ProfileMenu({go}){
  const [open,setOpen]=useState(false);
  const wrap=useRef(null);
  useEffect(()=>{
    if(!open)return;
    const away=e=>{if(wrap.current&&!wrap.current.contains(e.target))setOpen(false);};
    const esc=e=>{if(e.key==="Escape")setOpen(false);};
    document.addEventListener("mousedown",away);window.addEventListener("keydown",esc);
    return()=>{document.removeEventListener("mousedown",away);window.removeEventListener("keydown",esc);};
  },[open]);
  const pick=to=>{setOpen(false);go(to);};
  return <div className="profile-wrap" ref={wrap}>
    {open&&<div className="profile-menu" role="menu">
      <button role="menuitem" onClick={()=>pick("/nastavenia/profil")}><Icon name="cog" size={16}/>Profil</button>
      <hr/>
      <button role="menuitem" onClick={()=>pick("/login")}><Icon name="logout" size={16}/>Odhlásiť sa</button>
    </div>}
    <button className={`profile-card ${open?"is-open":""}`} aria-haspopup="menu" aria-expanded={open} onClick={()=>setOpen(o=>!o)}>
      <span className="avatar">{STUDENT.initials}</span>
      <span style={{minWidth:0}}><span className="profile-name">{STUDENT.name}</span><span className="profile-role">{STUDENT.role}</span></span>
      <span className="profile-chev"><Icon name="up" size={16}/></span>
    </button>
  </div>;
}
function Sidebar({active,go}){
  const [hint,setHint]=useState(null);
  return <aside className="sidebar">
    <div className="brand"><span className="brand-mark"><Icon name="sparkle" size={16}/></span>
      <span><span className="brand-name" style={{display:"block"}}>Skyro</span><span className="brand-sub">Externé štúdium</span></span></div>
    <nav className="nav" aria-label="Hlavná navigácia">
      <div className="nav-label">Ponuka</div>
      {NAV.map(n=>{
        const item=<button key={n.id} className={`nav-item ${active===n.id?"is-active":""}`} disabled={n.disabled}
          aria-current={active===n.id?"page":undefined} aria-describedby={n.disabled?`hint-${n.id}`:undefined}
          onClick={()=>n.route&&go(n.route)}>
          <Icon name={n.icon} size={24}/><span>{n.label}</span>{n.disabled&&<span className="nav-item-tag">Čoskoro</span>}</button>;
        if(!n.disabled) return item;
        return <div className="nav-hint" key={n.id} onMouseEnter={()=>setHint(n.id)} onMouseLeave={()=>setHint(null)} onFocus={()=>setHint(n.id)} onBlur={()=>setHint(null)}>
          {item}
          {hint===n.id&&<div className="nav-hint-bubble" id={`hint-${n.id}`} role="note">{n.reason}</div>}
          {hint!==n.id&&<span className="sr" id={`hint-${n.id}`}>{n.reason}</span>}
        </div>;
      })}
    </nav>
    <ProfileMenu go={go}/>
  </aside>;
}
function DashHeader({go,onBell}){
  return <header className="chead">
    <div className="chead-left">
      <h1 className="greeting">Dobrý večer, {STUDENT.first}</h1>
      <p className="motivation">Dnes ťa čaká jeden blok — <b style={{fontWeight:"var(--font-weight-medium)"}}>Cykly a iterácie</b> od 18:00. Zvyšok týždňa máš rozvrhnutý.</p>
    </div>
    <div className="chead-right">
      <button className="icon-btn" aria-label="Oznamy — 2 neprečítané" onClick={onBell}><Icon name="bell" size={24}/><span className="dot"/></button>
    </div>
  </header>;
}
function PageHeader({title,sub,back,go,children}){
  return <header className="chead">
    <div className="chead-left">
      {back&&<button className="backlink" onClick={()=>go(back.to)}><Icon name="left" size={16}/>{back.label}</button>}
      <h1 className="page-title">{title}</h1>{sub&&<p className="page-sub">{sub}</p>}
    </div>
    {children&&<div className="chead-right">{children}</div>}
  </header>;
}
function Tile({icon,c,name,meta,onClick}){
  return <button className="tile" onClick={onClick}>
    <span className="tile-icon" style={{background:subjColor(c,"icon")}}><Icon name={icon} size={20}/></span>
    <span style={{minWidth:0}}><span className="tile-name" style={{display:"block"}}>{name}</span><span className="tile-meta">{meta}</span></span>
    <span style={{marginLeft:"auto",color:"var(--neutral-400)"}}><Icon name="right" size={16}/></span>
  </button>;
}
Object.assign(window,{ProfileMenu,STATE_META,StateBadge,Card,CardHead,Btn,Progress,SubjectChip,Toggle,TabBar,SearchInput,Switch,EmptyState,Dialog,Toast,Skel,Sidebar,DashHeader,PageHeader,Tile,NAV});
