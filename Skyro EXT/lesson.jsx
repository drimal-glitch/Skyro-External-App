// Skyro EXT — Lekcia: AI Tutor (left) + čítanka materiálu (right)
const LESSON={id:"l5",name:"Cykly a iterácie",subject:"Programovanie",subjectSlug:"programovanie",c:1,icon:"code",unit:"Riadenie toku programu",chapter:"Cykly",min:90};

function CodeBlock({lines}){
  return <pre className="code"><code>{lines.map((l,i)=><div key={i} dangerouslySetInnerHTML={{__html:l}}/>)}</code></pre>;
}
const MC={q:"Ktorý cyklus použiješ, keď počet opakovaní vopred nepoznáš?",kind:"Výber jednej odpovede",
  options:[{k:"A",t:"for — počet opakovaní je daný rozsahom"},{k:"B",t:"while — opakuje sa, kým platí podmienka"},{k:"C",t:"Ani jeden, počet opakovaní treba vždy poznať"}],correct:"B",
  ok:"Presne tak. while sa hodí na čítanie vstupu alebo čakanie na podmienku — počet krokov vyjde až za behu.",
  no:"Nie tento. Pri neznámom počte opakovaní potrebuješ podmienku na začiatku každého kroku — to je while. for je vhodný vtedy, keď rozsah poznáš (napríklad prechod poľom)."};
const BLANK={q:"Doplň kľúčové slovo, ktoré ukončí cyklus okamžite:",kind:"Doplň chýbajúce slovo",answer:"break",
  pre:"for (const n of cisla) { if (n < 0) ",post:"; }",
  ok:"Áno — break ukončí celý cyklus. Keby si chcel len preskočiť jeden krok, použiješ continue.",
  no:"Ešte nie. Toto slovo ukončí celý cyklus, nielen aktuálny krok. Skús break — a pre preskočenie jedného kroku si zapamätaj continue."};

function MCWidget({state,setState}){
  const {sel,submitted}=state;
  const evaluated=submitted;
  const isRight=sel===MC.correct;
  return <div className="widget">
    <div className="widget-kind"><Icon name="sparkle" size={16}/>{MC.kind}</div>
    <div className="widget-q">{MC.q}</div>
    <div className="stack tight">
      {MC.options.map(o=>{
        let cls="";
        if(!evaluated&&sel===o.k)cls="selected";
        if(evaluated&&o.k===MC.correct)cls="correct";
        if(evaluated&&sel===o.k&&!isRight)cls="incorrect";
        return <button key={o.k} className={`opt ${cls}`} disabled={evaluated} onClick={()=>setState({sel:o.k,submitted:false})}>
          <span className="opt-key">{o.k}</span><span>{o.t}</span>
          {evaluated&&o.k===MC.correct&&<span className="opt-verdict"><Icon name="check" size={16}/>Správne</span>}
          {evaluated&&sel===o.k&&!isRight&&<span className="opt-verdict"><Icon name="x" size={16}/>Tvoja odpoveď</span>}
        </button>;
      })}
    </div>
    {!evaluated
      ?<div className="widget-foot"><Btn size="sm" disabled={!sel} onClick={()=>setState({sel,submitted:true})}>Odoslať odpoveď</Btn>
        <span className="helptext">{sel?"Odpoveď môžeš pred odoslaním zmeniť.":"Vyber jednu možnosť."}</span></div>
      :<>
        <div className="widget-foot"><span className={`widget-result ${isRight?"ok":"no"}`} role="status">
          <Icon name={isRight?"checkCircle":"alert"} size={16}/>{isRight?"Odpoveď je správna":"Odpoveď nie je správna"}</span>
          {!isRight&&<Btn variant="quiet" size="sm" onClick={()=>setState({sel:null,submitted:false})}>Skúsiť znova</Btn>}</div>
        <div className="explanation"><Icon name="info" size={16} style={{flex:"0 0 auto",marginTop:4}}/><span>{isRight?MC.ok:MC.no}</span></div>
      </>}
  </div>;
}
function BlankWidget({state,setState}){
  const {val,submitted}=state;
  const isRight=val.trim().toLowerCase()===BLANK.answer;
  return <div className="widget">
    <div className="widget-kind"><Icon name="sparkle" size={16}/>{BLANK.kind}</div>
    <div className="widget-q">{BLANK.q}</div>
    <div className="blank-row">
      <code style={{fontFamily:"var(--font-family-mono)",fontSize:"var(--font-size-sm)"}}>{BLANK.pre}</code>
      <input className={`blank-input ${submitted?(isRight?"correct":"incorrect"):""}`} value={val} disabled={submitted}
        placeholder="doplň" aria-label={BLANK.q} onChange={e=>setState({val:e.target.value,submitted:false})}/>
      <code style={{fontFamily:"var(--font-family-mono)",fontSize:"var(--font-size-sm)"}}>{BLANK.post}</code>
    </div>
    {!submitted
      ?<div className="widget-foot"><Btn size="sm" disabled={!val.trim()} onClick={()=>setState({val,submitted:true})}>Odoslať odpoveď</Btn>
        <span className="helptext">Stačí jedno slovo.</span></div>
      :<>
        <div className="widget-foot"><span className={`widget-result ${isRight?"ok":"no"}`} role="status">
          <Icon name={isRight?"checkCircle":"alert"} size={16}/>{isRight?"Odpoveď je správna":"Odpoveď nie je správna"}</span>
          {!isRight&&<Btn variant="quiet" size="sm" onClick={()=>setState({val:"",submitted:false})}>Skúsiť znova</Btn>}</div>
        <div className="explanation"><Icon name="info" size={16} style={{flex:"0 0 auto",marginTop:4}}/><span>{isRight?BLANK.ok:BLANK.no}</span></div>
      </>}
  </div>;
}
const INITIAL_TURNS=[
  {who:"tutor",text:["Vitaj v lekcii <b>Cykly a iterácie</b>. Materiál máš vpravo — čítaš od miesta, kde si naposledy skončila (Cyklus <code>while</code>)."," Keď na niečo narazíš, napíš mi to sem. Môžem ti k tomu dať aj kontrolnú otázku."]},
  {who:"me",text:["Nechápem rozdiel medzi <code>for</code> a <code>while</code>. Kedy mám použiť ktorý?"]},
  {who:"tutor",text:["Rozdiel je v tom, čo o opakovaní vieš dopredu.","<b>for</b> použiješ, keď poznáš rozsah — prechádzaš pole, počítaš od 1 do 10. <b>while</b> použiješ, keď rozsah nepoznáš a máš len podmienku, ktorá musí platiť."],
   code:['<span class="k">let</span> pokus = <span class="s">0</span>;','<span class="k">while</span> (!prihlaseny && pokus &lt; <span class="s">3</span>) {','  prihlaseny = <span class="f">skusPrihlasenie</span>();','  pokus++;','}','<span class="c">// počet krokov vyjde až za behu</span>'],
   after:"mc"},
];
function LessonScreen({go,reset,clearReset}){
  const [full,setFull]=React.useState(false);
  const [mc,setMc]=React.useState({sel:null,submitted:false});
  const [blank,setBlank]=React.useState({val:"",submitted:false});
  const [turns,setTurns]=React.useState(reset?[]:INITIAL_TURNS);
  const [draft,setDraft]=React.useState("");
  const [thinking,setThinking]=React.useState(false);
  const status=React.useRef(null);
  const threadRef=React.useRef(null);
  React.useEffect(()=>{status.current&&status.current.focus();},[]);
  React.useEffect(()=>{const t=threadRef.current;if(t)t.scrollTop=t.scrollHeight;},[turns,thinking]);
  const send=()=>{
    if(!draft.trim())return;
    const text=draft.trim();
    setTurns(t=>[...t,{who:"me",text:[text]}]);setDraft("");setThinking(true);
    setTimeout(()=>{
      setThinking(false);
      setTurns(t=>[...t,{who:"tutor",text:["Dobrá otázka. <code>break</code> a <code>continue</code> riadia priebeh cyklu: prvý ho ukončí celý, druhý preskočí len aktuálny krok.","Skús to na jednom príklade — doplň chýbajúce slovo."],after:"blank"}]);
    },900);
  };
  const start=()=>{setTurns(INITIAL_TURNS);clearReset();};
  return <div className={`lesson-shell ${full?"is-full":""}`} style={full?{gridTemplateColumns:"1fr"}:null}>
    {!full&&<section className="lesson-col tutor" aria-label="AI Tutor">
      <div className="lesson-topbar">
        <span className="status-dot"/>
        <div className="status-line" tabIndex={-1} ref={status}>
          <span>AI Tutor pracuje s lekciou</span><b>{LESSON.name}</b>
        </div>
        <span className="badge tint" style={{marginLeft:"auto"}}><Icon name="clock" size={16}/><span className="mono">{LESSON.min} min</span></span>
      </div>
      <div className="thread" ref={threadRef}>
        {reset&&turns.length===0&&<div className="card tight" style={{display:"flex",gap:"var(--space-3)",boxShadow:"none",background:"var(--color-status-info-bg)"}}>
          <Icon name="info" size={16} style={{color:"var(--color-status-info)",flex:"0 0 auto",marginTop:4}}/>
          <div><div style={{fontWeight:"var(--font-weight-medium)",color:"var(--color-status-info)"}}>Konverzácia bola vymazaná</div>
            <p className="helptext" style={{fontSize:"var(--font-size-sm)"}}>Od odchodu z lekcie prešlo viac ako 30 minút, takže sedenie s Tutorom sa uzavrelo. Materiál aj tvoj postup zostávajú — začneme novou konverzáciou.</p>
            <div style={{marginTop:"var(--space-3)"}}><Btn size="sm" onClick={start}>Začať konverzáciu</Btn></div></div>
        </div>}
        {turns.map((t,i)=><div className={`turn ${t.who==="me"?"me":""}`} key={i}>
          <div className="turn-who">{t.who==="me"?"Ty":<><Icon name="sparkle" size={16}/>AI Tutor</>}</div>
          <div className={`bubble ${t.who==="me"?"student":"tutor"}`}>{t.text.map((p,j)=><p key={j} dangerouslySetInnerHTML={{__html:p}}/>)}</div>
          {t.code&&<CodeBlock lines={t.code}/>}
          {t.after==="mc"&&<MCWidget state={mc} setState={setMc}/>}
          {t.after==="blank"&&<BlankWidget state={blank} setState={setBlank}/>}
        </div>)}
        {thinking&&<div className="turn"><div className="turn-who"><Icon name="sparkle" size={16}/>AI Tutor</div>
          <div className="bubble tutor" style={{color:"var(--color-text-tertiary)"}}>píše…</div></div>}
      </div>
      <div className="composer">
        <div className="composer-row">
          <button className="icon-btn" aria-label="Priložiť súbor" style={{boxShadow:"var(--input-ring)",background:"var(--input-bg)"}}><Icon name="clip" size={24}/></button>
          <textarea placeholder="Napíš otázku k lekcii…" value={draft} onChange={e=>setDraft(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} aria-label="Otázka pre AI Tutora"/>
          <Btn onClick={send} disabled={!draft.trim()} aria-label="Odoslať"><Icon name="send" size={16}/></Btn>
        </div>
        <p className="helptext">Tutor odpovedá z materiálov tejto lekcie. Enter odošle, Shift + Enter zaláme riadok.</p>
      </div>
    </section>}
    <section className="lesson-col" aria-label="Učebný materiál">
      <div className="lesson-topbar">
        <div className="crumbs" style={{minWidth:0,flex:1}}>
          <a href={`#/materialy/${LESSON.subjectSlug}`} onClick={()=>go(`/materialy/${LESSON.subjectSlug}`)}>{LESSON.subject}</a><Icon name="right" size={16}/>
          <a href={`#/materialy/${LESSON.subjectSlug}/riadenie-toku`} onClick={()=>go(`/materialy/${LESSON.subjectSlug}/riadenie-toku`)}>{LESSON.unit}</a><Icon name="right" size={16}/>
          <span style={{color:"var(--color-text-primary)"}}>{LESSON.name}</span>
        </div>
        <button className="icon-btn" aria-label="Stiahnuť materiál"><Icon name="download" size={24}/></button>
        <button className="icon-btn" aria-label={full?"Ukončiť režim na celú šírku":"Zobraziť na celú šírku"} onClick={()=>setFull(f=>!f)}><Icon name="expand" size={24}/></button>
      </div>
      <div className="reader">
        <div className="reader-prose">
          <div className="eyebrow">{LESSON.chapter} · lekcia 5 z 7</div>
          <h2 style={{marginTop:"var(--space-3)"}}>Cykly a iterácie</h2>
          <p>Cyklus je nástroj na opakovanie tej istej práce. Namiesto toho, aby si tú istú operáciu napísala desaťkrát, opíšeš ju raz a povieš, dokedy sa má opakovať. Rozdiel medzi typmi cyklov nie je vo výsledku, ale v tom, čo o opakovaní vieš dopredu.</p>
          <h3>Cyklus <code>for</code></h3>
          <p>Použiješ ho vtedy, keď rozsah poznáš — prechádzaš pole, počítaš od jednej do desiatich, spracúvaš riadky súboru. Riadiaca premenná sa mení predvídateľne a cyklus skončí sám.</p>
          <CodeBlock lines={['<span class="k">const</span> cisla = [<span class="s">3</span>, <span class="s">8</span>, <span class="s">-2</span>, <span class="s">5</span>];','<span class="k">let</span> sucet = <span class="s">0</span>;','<span class="k">for</span> (<span class="k">const</span> n <span class="k">of</span> cisla) {','  sucet += n;','}','<span class="f">console</span>.<span class="f">log</span>(sucet); <span class="c">// 14</span>']}/>
          <h3>Cyklus <code>while</code></h3>
          <p>Keď počet opakovaní dopredu nepoznáš, potrebuješ podmienku, ktorá sa vyhodnotí pred každým krokom. Typickým prípadom je čítanie vstupu alebo opakovaný pokus o operáciu, ktorá môže zlyhať.</p>
          <CodeBlock lines={['<span class="k">let</span> zostatok = <span class="s">1250</span>;','<span class="k">let</span> mesiac = <span class="s">0</span>;','<span class="k">while</span> (zostatok &gt; <span class="s">0</span>) {','  zostatok -= <span class="s">200</span>;','  mesiac++;','}','<span class="c">// mesiac === 7</span>']}/>
          <div className="callout"><Icon name="alert" size={16}/><span>Ak sa podmienka nikdy nezmení na nepravdivú, cyklus sa nezastaví. Pri <code>while</code> vždy skontroluj, že v tele cyklu meníš to, čo podmienka číta.</span></div>
          <h3>Prerušenie a preskočenie kroku</h3>
          <p>Dva príkazy menia priebeh cyklu zvnútra:</p>
          <ul>
            <li><code>break</code> — ukončí celý cyklus okamžite.</li>
            <li><code>continue</code> — preskočí zvyšok aktuálneho kroku a pokračuje ďalším.</li>
          </ul>
          <CodeBlock lines={['<span class="k">for</span> (<span class="k">const</span> n <span class="k">of</span> cisla) {','  <span class="k">if</span> (n &lt; <span class="s">0</span>) <span class="k">break</span>;      <span class="c">// koniec cyklu</span>','  <span class="k">if</span> (n % <span class="s">2</span> === <span class="s">0</span>) <span class="k">continue</span>; <span class="c">// preskoč párne</span>','  <span class="f">console</span>.<span class="f">log</span>(n);','}']}/>
          <h3>Zhrnutie</h3>
          <p>Rozsah poznáš, použi <code>for</code>. Máš len podmienku, použi <code>while</code>. A vždy sa uisti, že cyklus má ako skončiť — nekonečný cyklus je najčastejšia chyba v tejto lekcii.</p>
        </div>
      </div>
    </section>
  </div>;
}
Object.assign(window,{LessonScreen,LESSON});
