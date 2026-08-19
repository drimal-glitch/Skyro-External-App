// Skyro EXT — prihlásenie a obnova hesla: sedem obrazoviek na jednom split layoute
const ALLOWED_DOMAIN="skyro.sk";
function AuthBrand({step}){
  return <aside className="auth-brand">
    <div className="auth-mark"><span className="brand-mark"><Icon name="sparkle" size={16}/></span>
      <span><span className="brand-name" style={{display:"block"}}>Skyro</span><span className="brand-sub">Externé štúdium</span></span></div>
    <div>
      <h2 className="auth-claim">Ty si vyberáš čas. Obsah máme pripravený.</h2>
      <p className="auth-claim-sub">Naplánuj si týždeň, lekcie sa do blokov doplnia samé a AI Tutor je pri každej z nich.</p>
    </div>
    <div className="auth-steps">{step&&<span>{step}</span>}<span style={{marginLeft:"auto"}}>skyro.sk</span></div>
  </aside>;
}
function AuthShell({children,step}){
  return <div className="auth"><section className="auth-form"><div className="auth-form-inner">{children}</div></section><AuthBrand step={step}/></div>;
}
function LoginScreen({go,variant}){
  const [expanded,setExpanded]=React.useState(variant==="invalid");
  const [email,setEmail]=React.useState(variant==="invalid"?"nina.kovacova@skyro.sk":"");
  const [pwd,setPwd]=React.useState(variant==="invalid"?"tajneheslo":"");
  const [error,setError]=React.useState(variant==="invalid");
  if(variant==="unsupported")return <AuthShell step="Prihlásenie">
    <div><h1 className="auth-title">Tento účet nemá prístup</h1>
      <p className="auth-sub">Do aplikácie sa dá prihlásiť len účtom, ktorý škola vedie v systéme. Adresa, ktorú si zadala, medzi ne nepatrí.</p></div>
    <div className="auth-alert" role="alert"><Icon name="alert" size={16} style={{flex:"0 0 auto"}}/>
      <span>Použi školský e-mail v tvare <b>meno.priezvisko@{ALLOWED_DOMAIN}</b>. Ak ho nemáš, napíš nám na podpora@skyro.sk a prístup ti vytvoríme.</span></div>
    <Btn className="btn-full" onClick={()=>go("/login")}>Skúsiť iný účet</Btn>
    <p className="auth-foot">Potrebuješ pomoc? <a href="mailto:podpora@skyro.sk">podpora@skyro.sk</a></p>
  </AuthShell>;
  const submit=()=>{
    if(!email.includes("@")||pwd.length<1){setError(true);return;}
    if(!email.trim().toLowerCase().endsWith("@"+ALLOWED_DOMAIN)){go("/login/unsupported");return;}
    if(pwd.length<8){setError(true);return;}
    go("/");
  };
  return <AuthShell step="Prihlásenie">
    <div><h1 className="auth-title">Prihlásenie</h1><p className="auth-sub">Vitaj späť. Pokračuj tam, kde si skončila.</p></div>
    {error&&<div className="auth-alert" role="alert"><Icon name="alert" size={16} style={{flex:"0 0 auto"}}/>
      <span>Nesprávny e-mail alebo heslo. Skús to znova — alebo si nastav nové heslo.</span></div>}
    <button className="google-btn" onClick={()=>go("/")}>Prihlásiť sa cez Google</button>
    {!expanded
      ?<><div className="divider">alebo</div>
        <Btn variant="quiet" className="btn-full" onClick={()=>setExpanded(true)}>Prihlásiť sa e-mailom a heslom</Btn></>
      :<><div className="divider">alebo e-mailom</div>
        <div className="stack">
          <label className="field"><span className="field-label">Školský e-mail</span>
            <input className={`input ${error?"invalid":""}`} value={email} type="email" autoComplete="username"
              placeholder={`meno.priezvisko@${ALLOWED_DOMAIN}`} onChange={e=>{setEmail(e.target.value);setError(false);}}/></label>
          <label className="field"><span className="field-label">Heslo</span>
            <input className={`input ${error?"invalid":""}`} value={pwd} type="password" autoComplete="current-password"
              onChange={e=>{setPwd(e.target.value);setError(false);}} onKeyDown={e=>{if(e.key==="Enter")submit();}}/></label>
          <Btn className="btn-full" onClick={submit}>Prihlásiť sa</Btn>
          <p style={{textAlign:"center"}}><a href="#/reset" onClick={()=>go("/reset")}>Zabudnuté heslo</a></p>
        </div></>}
    <p className="auth-foot">Prihlásením potvrdzuješ školský poriadok používania.</p>
  </AuthShell>;
}
function ResetScreen({go,step}){
  const [email,setEmail]=React.useState("");
  const [pwd,setPwd]=React.useState("");
  const [pwd2,setPwd2]=React.useState("");
  const weak=pwd.length>0&&pwd.length<8;
  const mismatch=pwd2.length>0&&pwd!==pwd2;
  if(step==="sent")return <AuthShell step="Obnova hesla · 2 zo 4">
    <div><h1 className="auth-title">Skontroluj si e-mail</h1>
      <p className="auth-sub">Ak k zadanej adrese existuje účet, poslali sme naň odkaz na nastavenie nového hesla. Odkaz platí 60 minút a dá sa použiť raz.</p></div>
    <div className="auth-alert info"><Icon name="mail" size={16} style={{flex:"0 0 auto"}}/>
      <span>E-mail nemusí prísť okamžite. Pozri aj priečinok s nevyžiadanou poštou.</span></div>
    <Btn className="btn-full" onClick={()=>go("/reset/token")}>Otvoriť odkaz z e-mailu</Btn>
    <Btn variant="quiet" className="btn-full" onClick={()=>go("/login")}>Späť na prihlásenie</Btn>
    <p className="auth-foot">Odkaz nedošiel? <a href="#/reset" onClick={()=>go("/reset")}>Skús to ešte raz</a></p>
  </AuthShell>;
  if(step==="token")return <AuthShell step="Obnova hesla · 3 zo 4">
    <div><h1 className="auth-title">Nové heslo</h1><p className="auth-sub">Zvoľ si heslo, ktoré nepoužívaš nikde inde. Aspoň 8 znakov.</p></div>
    <div className="stack">
      <label className="field"><span className="field-label">Nové heslo</span>
        <input className={`input ${weak?"invalid":""}`} type="password" value={pwd} autoComplete="new-password" onChange={e=>setPwd(e.target.value)}/>
        {weak&&<span className="field-note" style={{color:"var(--color-status-error)"}}>Heslo musí mať aspoň 8 znakov.</span>}</label>
      <label className="field"><span className="field-label">Zopakuj heslo</span>
        <input className={`input ${mismatch?"invalid":""}`} type="password" value={pwd2} autoComplete="new-password" onChange={e=>setPwd2(e.target.value)}/>
        {mismatch&&<span className="field-note" style={{color:"var(--color-status-error)"}}>Heslá sa nezhodujú.</span>}</label>
      <Btn className="btn-full" disabled={pwd.length<8||pwd!==pwd2} onClick={()=>go("/reset/done")}>Nastaviť heslo</Btn>
    </div>
    <p className="auth-foot">Odkaz už nefunguje? <a href="#/reset/expired" onClick={()=>go("/reset/expired")}>Vyžiadaj si nový</a></p>
  </AuthShell>;
  if(step==="done")return <AuthShell step="Obnova hesla · 4 zo 4">
    <div className="stack">
      <span className="ann-icon" style={{background:"var(--color-status-success-bg)",width:"48px",height:"48px",color:"var(--color-status-success)"}}><Icon name="check" size={24}/></span>
      <h1 className="auth-title">Heslo je nastavené</h1>
      <p className="auth-sub" style={{marginTop:0}}>Prihlás sa novým heslom. Staré odkazy na obnovu už neplatia.</p></div>
    <Btn className="btn-full" onClick={()=>go("/login")}>Prihlásiť sa</Btn>
  </AuthShell>;
  if(step==="expired")return <AuthShell step="Obnova hesla">
    <div><h1 className="auth-title">Odkaz už neplatí</h1><p className="auth-sub">Odkaz na obnovu hesla platí 60 minút a dá sa použiť raz. Pošleme ti nový.</p></div>
    <div className="auth-alert"><Icon name="clock" size={16} style={{flex:"0 0 auto"}}/><span>Tento odkaz bol vytvorený <time className="mono">17. 8. 2026, 21:14</time>.</span></div>
    <Btn className="btn-full" onClick={()=>go("/reset")}>Poslať nový odkaz</Btn>
    <Btn variant="quiet" className="btn-full" onClick={()=>go("/login")}>Späť na prihlásenie</Btn>
  </AuthShell>;
  return <AuthShell step="Obnova hesla · 1 zo 4">
    <div><h1 className="auth-title">Zabudnuté heslo</h1><p className="auth-sub">Zadaj školský e-mail a pošleme naň odkaz na nastavenie nového hesla.</p></div>
    <label className="field"><span className="field-label">Školský e-mail</span>
      <input className="input" type="email" value={email} placeholder={`meno.priezvisko@${ALLOWED_DOMAIN}`}
        onChange={e=>setEmail(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&email.includes("@"))go("/reset/sent");}}/></label>
    <Btn className="btn-full" disabled={!email.includes("@")} onClick={()=>go("/reset/sent")}>Poslať odkaz</Btn>
    <Btn variant="quiet" className="btn-full" onClick={()=>go("/login")}>Späť na prihlásenie</Btn>
  </AuthShell>;
}
Object.assign(window,{LoginScreen,ResetScreen,AuthShell});
