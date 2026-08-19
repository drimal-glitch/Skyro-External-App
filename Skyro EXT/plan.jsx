// Skyro EXT — Môj plán (/plan): drag & drop, keyboard path, save + lesson assignment
const DURATIONS=[45,60,90];
const chronoSort=(a,b)=>a.day-b.day||a.hour-b.hour;
let blockSeq=100;
const newBlockId=()=>`nb${++blockSeq}`;

function AddBlockDialog({onAdd,onCancel,taken}){
  const free=(()=>{for(const d of[TODAY,...DAYS.map((_,i)=>i)])for(const h of HOURS)if(!taken.some(b=>b.day===d&&b.hour===h))return{d,h};return{d:TODAY,h:18};})();
  const [day,setDay]=React.useState(free.d);
  const [hour,setHour]=React.useState(free.h);
  const [min,setMin]=React.useState(60);
  const busy=taken.some(b=>b.day===+day&&b.hour===+hour);
  return <div className="scrim" onClick={e=>e.target===e.currentTarget&&onCancel()}>
    <div className="dialog" role="dialog" aria-modal="true" aria-label="Pridať blok">
      <h3>Pridať blok</h3>
      <p>Vyber deň, začiatok a dĺžku. Rovnaká vec ako pretiahnutie blokov myšou — len z klávesnice.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"var(--space-3)",marginTop:"var(--space-5)"}}>
        <label className="field"><span className="field-label">Deň</span>
          <select className="input" value={day} onChange={e=>setDay(+e.target.value)} autoFocus>
            {DAYS.map((d,i)=><option key={d} value={i}>{d} {DAY_NUMS[i]}. 8.</option>)}</select></label>
        <label className="field"><span className="field-label">Začiatok</span>
          <select className="input" value={hour} onChange={e=>setHour(+e.target.value)}>{HOURS.map(h=><option key={h} value={h}>{hourLabel(h)}</option>)}</select></label>
        <label className="field"><span className="field-label">Dĺžka</span>
          <select className="input" value={min} onChange={e=>setMin(+e.target.value)}>{DURATIONS.map(m=><option key={m} value={m}>{m} min</option>)}</select></label>
      </div>
      {busy&&<div className="auth-alert" style={{marginTop:"var(--space-4)"}}><Icon name="info" size={16}/><span>V tomto termíne už blok máš. Vyber iný čas alebo deň.</span></div>}
      <div className="dialog-actions"><Btn variant="quiet" onClick={onCancel}>Zrušiť</Btn>
        <Btn onClick={()=>onAdd({day:+day,hour:+hour,min:+min})} disabled={busy}>Pridať blok</Btn></div>
    </div></div>;
}
function PlanBlock({b,selected,onSelect,onRemove,onDragStart,onDragEnd,dragging,justDropped}){
  const filled=!!b.lesson;
  const bg=filled?subjColor(b.c,"tint"):null;
  return <div className="slot-wrap" style={{height:"100%"}}>
    <div className={`block ${filled?"":"empty"} ${selected?"is-selected":""} ${dragging?"is-dragging":""} ${justDropped?"snap":""}`}
      style={filled?{background:bg,opacity:b.done?.65:1}:null}
      draggable role="button" tabIndex={0} title={`${filled?b.lesson:"Voľný blok"} · ${DAYS[b.day]} ${hourLabel(b.hour)} · ${b.min} min`}
      aria-label={`${filled?b.lesson:"Voľný blok"}, ${DAYS[b.day]} ${hourLabel(b.hour)}, ${b.min} minút${selected?", vybraný":""}`}
      onDragStart={e=>onDragStart(e,b)} onDragEnd={onDragEnd}
      onClick={()=>onSelect(b.id)} onKeyDown={e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();onSelect(b.id);}}}>
      <span className="bt">{hourLabel(b.hour)}<i className="bmin">{b.min} min</i></span>
      <span className="bn">{b.done&&<Icon name="check" size={16} style={{marginRight:4}}/>}{filled?b.lesson:"Voľný blok"}</span>
      <button className="rm" aria-label="Odstrániť blok" onClick={e=>{e.stopPropagation();onRemove(b.id);}}><Icon name="x" size={16}/></button>
    </div></div>;
}
function PlanScreen({plan,setPlan,go}){
  const [week,setWeek]=React.useState("now");
  const [nextWeek,setNextWeek]=React.useState([]);
  const blocks=week==="now"?plan:nextWeek;
  const setBlocks=week==="now"?setPlan:setNextWeek;
  const [over,setOver]=React.useState(null);
  const [drag,setDrag]=React.useState(null);
  const [sel,setSel]=React.useState(null);
  const [dropped,setDropped]=React.useState(null);
  const [dialog,setDialog]=React.useState(null);
  const [toast,setToast]=React.useState(null);
  const [assigned,setAssigned]=React.useState(week==="now"?5:0);
  React.useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(null),2600);return()=>clearTimeout(t);},[toast]);
  const flash=id=>{setDropped(id);setTimeout(()=>setDropped(null),300);};

  const total=blocks.reduce((s,b)=>s+b.min,0);
  const pendingCount=Math.max(0,PENDING.length-blocks.filter(b=>b.lesson).length);
  const unsaved=blocks.some(b=>!b.lesson);

  const addBlock=({day,hour,min})=>{
    const b={id:newBlockId(),day,hour,min,lesson:null,subject:null,c:null,done:false};
    setBlocks(p=>[...p,b]);setDialog(null);setSel(b.id);flash(b.id);
  };
  const removeBlock=id=>{setBlocks(p=>p.filter(b=>b.id!==id));if(sel===id)setSel(null);};
  const moveBlock=(id,day,hour)=>{
    setBlocks(p=>{
      if(p.some(b=>b.day===day&&b.hour===hour&&b.id!==id))return p;
      return p.map(b=>b.id===id?{...b,day,hour}:b);
    });flash(id);
  };
  const onDrop=(day,hour)=>{
    setOver(null);
    if(!drag)return;
    if(drag.kind==="new"){
      if(blocks.some(b=>b.day===day&&b.hour===hour))return;
      addBlock({day,hour,min:drag.min});
    } else moveBlock(drag.id,day,hour);
    setDrag(null);
  };
  const save=()=>{
    const sorted=[...blocks].sort(chronoSort);
    let q=PENDING.filter(p=>!sorted.some(b=>b.done&&b.lesson===p.name));
    let used=0;
    const filled=sorted.map(b=>{
      if(b.done)return b;
      const p=q[used];
      if(!p)return {...b,lesson:null,subject:null,c:null};
      used++;
      return {...b,lesson:p.name,subject:p.subject,c:p.c,min:b.min};
    });
    setBlocks(filled);setAssigned(used);
    setToast(used?`Plán uložený — priradených ${used} lekcií`:"Plán uložený — bloky zostávajú vyhradeným časom");
  };
  React.useEffect(()=>{
    const k=e=>{
      if(!sel)return;
      const b=blocks.find(x=>x.id===sel);if(!b)return;
      const hi=HOURS.indexOf(b.hour);
      if(e.key==="ArrowRight"&&b.day<6){e.preventDefault();moveBlock(sel,b.day+1,b.hour);}
      if(e.key==="ArrowLeft"&&b.day>0){e.preventDefault();moveBlock(sel,b.day-1,b.hour);}
      if(e.key==="ArrowDown"&&hi<HOURS.length-1){e.preventDefault();moveBlock(sel,b.day,HOURS[hi+1]);}
      if(e.key==="ArrowUp"&&hi>0){e.preventDefault();moveBlock(sel,b.day,HOURS[hi-1]);}
      if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault();removeBlock(sel);}
      if(e.key==="Escape")setSel(null);
    };
    window.addEventListener("keydown",k);return()=>window.removeEventListener("keydown",k);
  },[sel,blocks]);

  return <div className="main-inner wide">
    <PageHeader title="Môj plán" sub="Rozvrhni si vlastný čas — lekcie doplníme podľa študijného plánu." back={{to:"/",label:"Prehľad"}} go={go}>
      <Toggle value={week} onChange={w=>{setWeek(w);setSel(null);}} options={[{value:"now",label:"Tento týždeň"},{value:"next",label:"Ďalší týždeň"}]}/>
      <span className="card-meta mono">{week==="now"?"18. – 24. 8.":"25. – 31. 8."}</span>
    </PageHeader>
    <div className="plan-layout">
      <Card className="tight">
        <div className="grid-scroll">
          <div className="pgrid">
            <div/>
            {DAYS.map((d,i)=><div key={d} className={`pgrid-head ${i===TODAY&&week==="now"?"today":""}`}>
              <div className="d">{d}</div><div className="n">{week==="now"?DAY_NUMS[i]:+DAY_NUMS[i]+7}. 8.</div></div>)}
            {HOURS.map(h=><React.Fragment key={h}>
              <div className="pgrid-time">{hourLabel(h)}</div>
              {DAYS.map((d,day)=>{
                const b=blocks.find(x=>x.day===day&&x.hour===h);
                const key=`${day}-${h}`;
                return <div key={key} className={`slot ${over===key&&!b?"is-over":""}`}
                  onDragOver={e=>{e.preventDefault();setOver(key);}} onDragLeave={()=>setOver(o=>o===key?null:o)}
                  onDrop={e=>{e.preventDefault();onDrop(day,h);}}>
                  {b&&<PlanBlock b={b} selected={sel===b.id} justDropped={dropped===b.id} dragging={drag&&drag.id===b.id}
                    onSelect={setSel} onRemove={removeBlock}
                    onDragStart={(e,bb)=>{e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",bb.id);setDrag({kind:"move",id:bb.id});}}
                    onDragEnd={()=>{setDrag(null);setOver(null);}}/>}
                </div>;
              })}
            </React.Fragment>)}
          </div>
        </div>
        <div className="legend" style={{marginTop:"var(--space-4)"}}>
          <span><i style={{background:"var(--color-bg-tertiary)",border:"1px dashed var(--color-border-strong)"}}/>Voľný blok</span>
          {[...new Set(blocks.filter(b=>b.subject).map(b=>b.subject))].map(s=>{const su=subjectBySlug(s);return <span key={s}><i style={{background:subjColor(su.c,"tint")}}/>{su.name}</span>;})}
          {blocks.some(b=>b.done)&&<span><Icon name="check" size={16}/>Splnené</span>}
        </div>
      </Card>

      <div className="stack">
        <Card className="tight stack">
          <div className="eyebrow">Nový blok</div>
          <div className="panel-block" draggable
            onDragStart={e=>{e.dataTransfer.effectAllowed="copy";e.dataTransfer.setData("text/plain","new");setDrag({kind:"new",min:60});}}
            onDragEnd={()=>{setDrag(null);setOver(null);}}>
            <Icon name="grip" size={16}/>Pretiahni do mriežky
            <span className="mono" style={{fontSize:"var(--font-size-xs)",color:"var(--color-text-tertiary)"}}>60 min</span>
          </div>
          <Btn variant="secondary" size="sm" className="btn-full" onClick={()=>setDialog("add")}><Icon name="plus" size={16}/>Pridať blok</Btn>
          <p className="helptext">Blok vyberieš kliknutím alebo klávesou Enter. Šípky ho presunú, Delete odstráni.</p>
        </Card>
        <Card className="tight stack">
          <div className="stat"><span>Naplánovaný čas</span><b>{Math.floor(total/60)} h{total%60?` ${total%60} min`:""}</b></div>
          <div className="stat"><span>Blokov</span><b>{blocks.length}</b></div>
          <div className="stat"><span>Priradených lekcií</span><b>{blocks.filter(b=>b.lesson).length}</b></div>
          <div className="stat"><span>Lekcií v poradí</span><b>{pendingCount}</b></div>
          <Btn className="btn-full" onClick={save} style={{marginTop:"var(--space-2)"}}>Uložiť plán</Btn>
          <p className="helptext">{unsaved?"Pri uložení sa voľné bloky naplnia lekciami v poradí podľa študijného plánu.":"Všetky bloky majú priradenú lekciu. Odstránením bloku sa lekcie pri ďalšom uložení prerozdelia."}</p>
        </Card>
        <Card className="tight stack tight">
          <div className="eyebrow">Nasleduje v pláne</div>
          {PENDING.slice(0,4).map(p=><div key={p.id} style={{display:"flex",gap:"var(--space-2)",alignItems:"center"}}>
            <SubjectChip c={p.c} icon={subjectBySlug(p.subject).icon} size="sm"/>
            <span style={{minWidth:0,fontSize:"var(--font-size-sm)"}}><span style={{display:"block",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{p.name}</span>
              <span className="mono" style={{fontSize:"var(--font-size-xs)",color:"var(--color-text-tertiary)"}}>{p.min} min</span></span>
          </div>)}
        </Card>
      </div>
    </div>
    {dialog==="add"&&<AddBlockDialog onAdd={addBlock} onCancel={()=>setDialog(null)} taken={blocks}/>}
    {toast&&<Toast>{toast}</Toast>}
  </div>;
}
Object.assign(window,{PlanScreen});
