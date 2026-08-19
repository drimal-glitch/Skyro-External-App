// Skyro EXT — icons + demo data (Slovak interface)
// Icons: Lucide (vendored geometry — this prototype runs on in-browser Babel with no
// bundler, so the paths below are Lucide's own, unmodified. In a bundled codebase the
// component is a one-line swap for: import { House, BookOpen, ... } from "lucide-react".
// One family, no exceptions. Stroke is locked at 1.5 here so it cannot drift per-call.
const ICON_PATHS = {
  home:["M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8","M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],
  chat:["M7.9 20A9 9 0 1 0 4 16.1L2 22z"],
  book:["M12 7v14","M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"],
  chart:["M3 3v16a2 2 0 0 0 2 2h16","M18 17V9","M13 17V5","M8 17v-3"],
  cog:["M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  bell:["M10.268 21a2 2 0 0 0 3.464 0","M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"],
  flame:["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"],
  calendar:["M8 2v4","M16 2v4","M3 10h18","M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"],
  tasks:["M12 11h4","M12 16h4","M8 11h.01","M8 16h.01","M9 2h6a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z","M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"],
  users:["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2","M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z","M22 21v-2a4 4 0 0 0-3-3.87","M16 3.13a4 4 0 0 1 0 7.75"],
  check:["M20 6 9 17l-5-5"],
  checkCircle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","m9 12 2 2 4-4"],
  circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],
  halfCircle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"],
  play:["M5 5.27a1 1 0 0 1 1.5-.87l11 6.73a1 1 0 0 1 0 1.74l-11 6.73A1 1 0 0 1 5 18.73z"],
  plus:["M5 12h14","M12 5v14"],
  x:["M18 6 6 18","m6 6 12 12"],
  left:["m15 18-6-6 6-6"],
  right:["m9 18 6-6-6-6"],
  down:["m6 9 6 6 6-6"],
  up:["m18 15-6-6-6 6"],
  search:["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z","m21 21-4.3-4.3"],
  download:["M12 15V3","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4","m7 10 5 5 5-5"],
  expand:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],
  clip:["m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"],
  send:["M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z","m21.854 2.147-10.94 10.939"],
  info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 16v-4","M12 8h.01"],
  alert:["m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3","M12 9v4","M12 17h.01"],
  megaphone:["m3 11 18-5v12L3 14v-3z","M11.6 16.8a3 3 0 1 1-5.8-1.6"],
  clock:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 6v6l4 2"],
  arrowRight:["M5 12h14","m12 5 7 7-7 7"],
  lock:["M7 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z","M7 9V7a5 5 0 0 1 10 0v2"],
  grip:["M9 6h.01","M9 12h.01","M9 18h.01","M15 6h.01","M15 12h.01","M15 18h.01"],
  star:["M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.11a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.895a.53.53 0 0 1 .294-.903l5.165-.756a2.122 2.122 0 0 0 1.597-1.16z"],
  note:["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z","M14 2v4a2 2 0 0 0 2 2h4","M10 9H8","M16 13H8","M16 17H8"],
  shield:["M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z","m9 12 2 2 4-4"],
  mail:["m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7","M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"],
  phone:["M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"],
  camera:["M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z","M15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"],
  pen:["M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z","m15 5 4 4"],
  trash:["M3 6h18","M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6","M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"],
  code:["m16 18 6-6-6-6","m8 6-6 6 6 6"],
  globe:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18","M2.5 9h19","M2.5 15h19"],
  database:["M12 8c4.418 0 8-1.343 8-3s-3.582-3-8-3-8 1.343-8 3 3.582 3 8 3z","M4 5v14c0 1.657 3.582 3 8 3s8-1.343 8-3V5","M4 12c0 1.657 3.582 3 8 3s8-1.343 8-3"],
  sigma:["M18 7V4H6l6 8-6 8h12v-3"],
  lang:["m5 8 6 6","m4 14 6-6 2-3","M2 5h12","M7 2h1","m22 22-5-10-5 10","M14 18h6"],
  terminal:["m7 11 2-2-2-2","M11 13h4","M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"],
  network:["M18 16h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z","M4 16h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z","M11 2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3","M12 12V8"],
  sparkle:["M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z","M20 2v4","M22 4h-4"],
  eyeOff:["m15 18-.722-3.25","M2 8a10.645 10.645 0 0 0 20 0","m20 15-1.726-2.05","m4 15 1.726-2.05","m9 18 .722-3.25"],
  inbox:["M22 12h-6l-2 3h-4l-2-3H2","M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"],
  moveIcon:["M12 2v20","M2 12h20","m15 5-3-3-3 3","m15 19-3 3-3-3","m5 9-3 3 3 3","m19 9 3 3-3 3"],
  logout:["m16 17 5-5-5-5","M21 12H9","M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"],
};
// Permitted sizes only: 16 inline with text, 20 inside subject tiles, 24 navigation and
// controls, 32 feature tiles. Anything else snaps — a scaled-to-fit icon is a drift.
const ICON_SIZES=[16,20,24,32];
function Icon({name,size=16,label,style,className}){
  const d=ICON_PATHS[name]||[];
  const s=ICON_SIZES.reduce((a,b)=>Math.abs(b-size)<Math.abs(a-size)?b:a);
  const a11y=label?{role:"img","aria-label":label}:{"aria-hidden":"true"};
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={style} className={className} {...a11y}>{d.map((p,i)=><path key={i} d={p}/>)}</svg>;
}
const subjColor=(i,k)=>`var(--subject-${i}-${k})`;

const STUDENT={name:"Nina Kováčová",first:"Nina",initials:"NK",role:"Externý študent",year:"2. ročník",field:"Informačné technológie",funding:"Samoplatca",payment:"Uhradené do 31. 1. 2027",email:"nina.kovacova@skyro.sk",phone:"+421 903 118 240",streak:12,health:"Bez zdravotných obmedzení"};

const SUBJECTS=[
  {slug:"programovanie",name:"Programovanie",c:1,icon:"code",progress:62,lessons:24,done:15,state:"in-progress",
   units:[{slug:"zaklady",name:"Základy jazyka",desc:"Syntax, premenné, typy a vstupno-výstupné operácie.",lessons:6,done:6,state:"completed"},
          {slug:"riadenie-toku",name:"Riadenie toku programu",desc:"Podmienky, cykly a vetvenie v praktických úlohách.",lessons:7,done:4,state:"in-progress",
           chapters:[{name:"Podmienky",lessons:[{id:"l1",name:"Podmienka if a else",min:45,state:"completed"},{id:"l2",name:"Vetvenie switch",min:45,state:"completed"},{id:"l3",name:"Vnorené podmienky",min:60,state:"completed"}]},
                     {name:"Cykly",lessons:[{id:"l4",name:"Cyklus while",min:60,state:"completed"},{id:"l5",name:"Cykly a iterácie",min:90,state:"in-progress"},{id:"l6",name:"Vnorené cykly nad poľom",min:60,state:"not-started"},{id:"l7",name:"Prerušenie a pokračovanie cyklu",min:45,state:"not-started"}]}]},
          {slug:"funkcie",name:"Funkcie a moduly",desc:"Rozklad úlohy na funkcie, parametre a návratové hodnoty.",lessons:6,done:3,state:"in-progress"},
          {slug:"objekty",name:"Objektový prístup",desc:"Triedy, instancie a zapuzdrenie.",lessons:5,done:2,state:"in-progress"}]},
  {slug:"webove-technologie",name:"Webové technológie",c:2,icon:"globe",progress:48,lessons:20,done:9,state:"in-progress",
   units:[{slug:"html",name:"Štruktúra dokumentu",desc:"Semantické HTML a prístupnosť.",lessons:5,done:5,state:"completed"},
          {slug:"css-layout",name:"Rozloženie v CSS",desc:"Flexbox, grid a responzívne správanie.",lessons:6,done:3,state:"in-progress"},
          {slug:"js-dom",name:"JavaScript a DOM",desc:"Udalosti, manipulácia s DOM, načítanie dát.",lessons:9,done:1,state:"in-progress"}]},
  {slug:"databazy",name:"Databázy",c:3,icon:"database",progress:35,lessons:18,done:6,state:"in-progress",
   units:[{slug:"model",name:"Relačný model",desc:"Entity, vzťahy a normálne formy.",lessons:6,done:5,state:"in-progress"},
          {slug:"sql",name:"Dotazy v SQL",desc:"SELECT, spájanie tabuliek a agregácie.",lessons:7,done:1,state:"in-progress"},
          {slug:"navrh",name:"Návrh databázy",desc:"Od zadania k schéme.",lessons:5,done:0,state:"not-started"}]},
  {slug:"matematika",name:"Matematika",c:4,icon:"sigma",progress:71,lessons:26,done:18,state:"in-progress",
   units:[{slug:"funkcie",name:"Funkcie",desc:"Lineárne, kvadratické a exponenciálne funkcie.",lessons:8,done:6,state:"in-progress"},
          {slug:"geometria",name:"Analytická geometria",desc:"Vektory, priamky a rovnice v rovine.",lessons:9,done:7,state:"in-progress"},
          {slug:"statistika",name:"Štatistika",desc:"Popisná štatistika a pravdepodobnosť.",lessons:9,done:5,state:"in-progress"}]},
  {slug:"anglicky-jazyk",name:"Anglický jazyk",c:5,icon:"lang",progress:83,lessons:22,done:18,state:"in-progress",
   units:[{slug:"gramatika",name:"Gramatika B1",desc:"Časy, podmienkové vety a trpný rod.",lessons:10,done:9,state:"in-progress"},
          {slug:"odborna",name:"Odborná angličtina v IT",desc:"Slovná zásoba, dokumentácia, e-mail.",lessons:12,done:9,state:"in-progress"}]},
  {slug:"slovensky-jazyk",name:"Slovenský jazyk a literatúra",c:6,icon:"book",progress:100,lessons:16,done:16,state:"completed",
   units:[{slug:"jazyk",name:"Jazyková zložka",desc:"Morfológia, syntax a štylistika.",lessons:8,done:8,state:"completed"},
          {slug:"literatura",name:"Literárna zložka",desc:"Moderná slovenská literatúra.",lessons:8,done:8,state:"completed"}]},
  {slug:"operacne-systemy",name:"Operačné systémy",c:7,icon:"terminal",progress:12,lessons:15,done:2,state:"in-progress",
   units:[{slug:"zaklady-os",name:"Základy OS",desc:"Procesy, pamäť a súborový systém.",lessons:8,done:2,state:"in-progress"},
          {slug:"shell",name:"Práca v príkazovom riadku",desc:"Shell, práva a skriptovanie.",lessons:7,done:0,state:"not-started"}]},
  {slug:"pocitacove-siete",name:"Počítačové siete",c:8,icon:"network",progress:0,lessons:14,done:0,state:"not-started",
   units:[{slug:"model",name:"Sieťové modely",desc:"OSI, TCP/IP a adresácia.",lessons:7,done:0,state:"not-started"},
          {slug:"sluzby",name:"Sieťové služby",desc:"DNS, DHCP, HTTP a bezpečnosť.",lessons:7,done:0,state:"not-started"}]},
];
const subjectBySlug=s=>SUBJECTS.find(x=>x.slug===s);

// lessons waiting to be assigned to plan blocks, in study-plan order
const PENDING=[
  {id:"p1",name:"Cykly a iterácie",subject:"programovanie",c:1,min:90,unit:"Riadenie toku programu"},
  {id:"p2",name:"Flexbox v praxi",subject:"webove-technologie",c:2,min:60,unit:"Rozloženie v CSS"},
  {id:"p3",name:"Kvadratické funkcie",subject:"matematika",c:4,min:90,unit:"Funkcie"},
  {id:"p4",name:"JOIN a poddotazy",subject:"databazy",c:3,min:60,unit:"Dotazy v SQL"},
  {id:"p5",name:"Present perfect v praxi",subject:"anglicky-jazyk",c:5,min:45,unit:"Gramatika B1"},
  {id:"p6",name:"Správa procesov",subject:"operacne-systemy",c:7,min:60,unit:"Základy OS"},
  {id:"p7",name:"Vnorené cykly nad poľom",subject:"programovanie",c:1,min:60,unit:"Riadenie toku programu"},
];
const DAYS=["Po","Ut","St","Št","Pi","So","Ne"];
const DAY_NUMS=["18","19","20","21","22","23","24"];
const TODAY=2; // Wednesday
const HOURS=[8,10,12,14,16,18,20];
const hourLabel=h=>`${h}:00`;

// saved plan for "this week" — dashboard preview reads this
const SAVED_PLAN=[
  {id:"b1",day:0,hour:18,min:90,lesson:"Podmienka if a else",subject:"programovanie",c:1,done:true},
  {id:"b2",day:1,hour:20,min:60,lesson:"Vetvenie switch",subject:"programovanie",c:1,done:true},
  {id:"b3",day:2,hour:18,min:90,lesson:"Cykly a iterácie",subject:"programovanie",c:1,done:false},
  {id:"b4",day:3,hour:16,min:60,lesson:"Flexbox v praxi",subject:"webove-technologie",c:2,done:false},
  {id:"b5",day:5,hour:10,min:90,lesson:"Kvadratické funkcie",subject:"matematika",c:4,done:false},
  {id:"b6",day:6,hour:16,min:60,lesson:null,subject:null,c:null,done:false},
];
const CONTINUE={subject:"Programovanie",c:1,icon:"code",unit:"Riadenie toku programu · Cykly",lesson:"Cykly a iterácie",progress:35,min:90,left:58,lessonId:"l5",
  at:"Cyklus while",section:2,sections:5,
  outline:[{n:"Načo sú cykly",min:10,state:"completed"},{n:"Cyklus while",min:22,state:"in-progress"},{n:"Cyklus for",min:20,state:"not-started"},{n:"break a continue",min:20,state:"not-started"},{n:"Cvičenia s AI Tutorom",min:18,state:"not-started"}],
  next:{name:"Flexbox v praxi",subject:"webove-technologie",c:2,day:"Št",time:"16:00",min:60}};

const CHART={
  now:{label:"Tento týždeň",values:[90,60,45,0,0,0,0]},
  prev:{label:"Minulý týždeň",values:[60,0,90,45,60,120,0]},
};

const ANNOUNCEMENTS=[
  {id:"a1",type:"exam",icon:"calendar",c:1,title:"Termíny skúšok za zimný semester",author:"Ing. Martin Novák",role:"Študijný referent",target:"2. ročník IT",time:"pred 2 h",unread:true,
   body:["Termíny skúšok za zimný semester sú zverejnené v systéme. Prihlasovanie je otvorené do 15. septembra, po tomto dátume sa termíny uzatvárajú a ďalší je možné otvoriť len na základe žiadosti.","Každý predmet má tri termíny. Ak sa na termín prihlásite a nezúčastníte sa bez oznámenia, termín sa počíta ako využitý.","Skúšky z Programovania a Webových technológií prebiehajú online, ostatné prezenčne v budove na Vysokoškolákov 4."]},
  {id:"a2",type:"materials",icon:"book",c:2,title:"Nové materiály: Rozloženie v CSS",author:"Mgr. Eva Bartošová",role:"Lektorka",target:"Webové technológie",time:"pred 1 d",unread:true,
   body:["Do tematického celku Rozloženie v CSS boli pridané tri nové lekcie o flexboxe a grid layoute vrátane cvičení pre AI Tutora.","Materiály sú dostupné okamžite. Ak už máte lekcie naplánované, nové sa priradia pri najbližšom uložení plánu."]},
  {id:"a3",type:"school",icon:"megaphone",c:6,title:"Konzultačné hodiny v septembri",author:"Ing. Martin Novák",role:"Študijný referent",target:"Všetci študenti",time:"pred 3 d",unread:false,
   body:["Konzultačné hodiny prebiehajú každý štvrtok od 16:00 do 18:00 online. Odkaz na miestnosť nájdete v kontaktoch pri konkrétnom lektorovi.","Na konzultáciu sa netreba prihlasovať, stačí prísť s otázkou."]},
  {id:"a4",type:"school",icon:"info",c:4,title:"Odstávka systému v nedeľu 24. 8.",author:"Skyro IT",role:"Správa systému",target:"Všetci študenti",time:"pred 5 d",unread:false,
   body:["V nedeľu 24. augusta od 2:00 do 6:00 bude systém nedostupný z dôvodu údržby.","Naplánované bloky sa nestratia. Ak sa v tom čase pokúsite otvoriť lekciu, uvidíte chybovú stránku — vráťte sa neskôr."]},
  {id:"a5",type:"exam",icon:"calendar",c:1,title:"Zmena termínu skúšky z Matematiky",author:"RNDr. Peter Hlavatý",role:"Lektor",target:"Matematika",time:"pred 1 t",unread:false,
   body:["Prvý termín skúšky z Matematiky sa presúva z 12. na 14. januára, čas a miestnosť zostávajú.","Kto sa už prihlásil, prihlášku netreba obnovovať."]},
];

const LECTURERS=[
  {name:"Ing. Martin Novák",subject:"Programovanie",email:"martin.novak@skyro.sk"},
  {name:"Mgr. Eva Bartošová",subject:"Webové technológie",email:"eva.bartosova@skyro.sk"},
  {name:"RNDr. Peter Hlavatý",subject:"Matematika",email:"peter.hlavaty@skyro.sk"},
  {name:"Ing. Lucia Demková",subject:"Databázy",email:"lucia.demkova@skyro.sk"},
  {name:"Mgr. Sarah Bennett",subject:"Anglický jazyk",email:"sarah.bennett@skyro.sk"},
  {name:"Ing. Tomáš Rusnák",subject:"Operačné systémy",email:"tomas.rusnak@skyro.sk"},
];
const CLASSMATES=["Adam Bezák","Barbora Vargová","Dominik Šimko","Jana Krajčíová","Lukáš Petrík","Mária Tóthová","Samuel Hraško","Zuzana Balážová"];

const ATTENDANCE=[
  {day:"Po 11. 8.",time:"18:00",min:90,lesson:"Podmienka if a else",subject:"Programovanie",c:1,ok:true},
  {day:"Ut 12. 8.",time:"20:00",min:60,lesson:"Vetvenie switch",subject:"Programovanie",c:1,ok:true},
  {day:"Št 14. 8.",time:"16:00",min:60,lesson:"Semantické HTML",subject:"Webové technológie",c:2,ok:false},
  {day:"So 16. 8.",time:"10:00",min:90,lesson:"Vektory v rovine",subject:"Matematika",c:4,ok:true},
  {day:"Po 18. 8.",time:"18:00",min:90,lesson:"Vnorené podmienky",subject:"Programovanie",c:1,ok:true},
  {day:"Ut 19. 8.",time:"20:00",min:60,lesson:"Cyklus while",subject:"Programovanie",c:1,ok:true},
  {day:"St 20. 8.",time:"18:00",min:90,lesson:"Cykly a iterácie",subject:"Programovanie",c:1,ok:false},
];
const RECORDS={
  pochvaly:[{title:"Pochvala za aktivitu v konzultáciách",meta:["12. 6. 2026","Pochvala","Mgr. Eva Bartošová"]},{title:"Najlepší projekt v predmete Webové technológie",meta:["3. 4. 2026","Pochvala","Mgr. Eva Bartošová"]}],
  poznamky:[{title:"Odovzdanie zadania po termíne — dohodnutý nový termín",meta:["28. 5. 2026","Poznámka","Ing. Martin Novák"]}],
  disciplinarne:[],
};
Object.assign(window,{Icon,ICON_PATHS,subjColor,STUDENT,SUBJECTS,subjectBySlug,PENDING,DAYS,DAY_NUMS,TODAY,HOURS,hourLabel,SAVED_PLAN,CONTINUE,CHART,ANNOUNCEMENTS,LECTURERS,CLASSMATES,ATTENDANCE,RECORDS});
