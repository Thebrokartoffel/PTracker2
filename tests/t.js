// Schnelltests für hourlay/index.html: node tests/t.js
const vm=require('vm'),fs=require('fs');
function mk(){const store={};const f=function(){return p;};
 const p=new Proxy(f,{get(t,k){if(k==='options')return[];if(k==='classList')return{add(){},remove(){},toggle(){},contains(){return false}};
  if(k==='style')return store.style||(store.style={});if(k===Symbol.toPrimitive)return()=>'';
  if(k in store)return store[k];if(k==='querySelectorAll')return()=>[p,p,p];if(k==='querySelector')return()=>p;if(k==='closest')return()=>null;return p;},
  set(t,k,v){store[k]=v;return true;},apply(){return p;}});return p;}
const ls={};
const ctx={document:mk(),window:{matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener(){}},
 localStorage:{getItem:k=>ls[k]??null,setItem:(k,v)=>{ls[k]=v},removeItem:k=>{delete ls[k]}},
 navigator:{},history:{pushState(){}},requestAnimationFrame(){},setTimeout(){return 0},clearTimeout(){},console,Blob:function(){},URL:{},Date,Math,JSON,Object,Array,String,Number,isFinite,parseInt,Error};
ctx.document.getElementById=()=>mk();ctx.document.querySelector=()=>mk();ctx.document.querySelectorAll=()=>[];ctx.document.addEventListener=()=>{};
vm.createContext(ctx);
vm.runInContext([...fs.readFileSync(require('path').join(__dirname,'..','hourlay','index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1],ctx);
const R=c=>vm.runInContext(c,ctx);
let ok=0,bad=0;function T(n,c){if(c){ok++;}else{bad++;console.log('FAIL',n);}}
// Feiertage
R("S.settings.state='HE'");
T('HE Fronleichnam 2027 voll',R("holN('2027-05-27')")==='Fronleichnam');
T('HE kein Reformationstag',R("holN('2027-10-31')")===null);
R("S.settings.state='BY'");
T('BY Hl. 3 Könige',R("holN('2027-01-06')")==='Heilige Drei Könige');
T('BY Mariä teilweise',R("holP('2027-08-15')")==='Mariä Himmelfahrt'&&R("holN('2027-08-15')")===null);
R("S.settings.state='SN'");
T('SN Buß- und Bettag 2027-11-17',R("holN('2027-11-17')")==='Buß- und Bettag');
T('SN Reformation',R("holN('2027-10-31')")==='Reformationstag');
T('SN Fronleichnam teilweise',R("holP('2027-05-27')")==='Fronleichnam');
R("S.settings.state=''");
T('ohne Land: Ostermontag 2027',R("holN('2027-03-29')")==='Ostermontag');
T('ohne Land: kein Fronleichnam',R("holN('2027-05-27')")===null);
T('Karfreitag 2027',R("holN('2027-03-26')")==='Karfreitag');
// Ferien
R("S.settings.state='HE'");
T('HE Herbstferien',R("ferienAt('2026-10-10')")==='Herbstferien');
T('HE kein Ferien',R("ferienAt('2026-09-10')")===null);
const sg=R("suggestYear('HE',2027)");
T('Schuljahr HE 2027/28',sg&&sg.start==='2027-08-07'&&sg.end==='2028-07-02');
T('Vorschlag 2026 HE',JSON.stringify(R("suggestYear('HE',2026)"))===JSON.stringify({start:'2026-08-08',end:'2027-06-27',year:2026}));
// Ziel automatisch
R("S.settings=cleanSettings({start:'2027-08-09',end:'2028-07-02',state:'HE',vacationTotal:20,defOff:8,workdays:[1,2,3,4,5]});syncGoal()");
console.log('Auto-Ziel HE 2027/28:',R("S.settings.goal"));
// Alte Daten (Diller) importieren
const old={entries:[{id:'a',date:'2026-08-05',type:'arbeit',start:'08:00',end:'15:00',real:7,off:8,taetigkeit:'<img src=x onerror=1>',note:''},
 {id:'b',date:'2026-08-06',type:'urlaub',start:null,end:null,real:0,off:0,taetigkeit:'',note:''}],
 settings:{start:'2026-08-04',goal:800,vacationTotal:24,workdays:[2,3,4],defStart:'08:00',defEnd:'15:00',defOff:8,pauseMin:0,realMode:'fix',realFix:7,theme:'light',std815:true,lastBackup:null}};
R("setData("+JSON.stringify(old)+")");
T('alt: Ziel bleibt 800 fest',R("S.settings.goal")===800&&R("S.settings.goalAuto")===false);
T('alt: Arbeitstage Di-Do',R("S.settings.workdays.join()")==='2,3,4');
T('alt: ein Zähler (real=off)',R("S.entries[0].real")===8&&R("tot().off")===8);
T('alt: Label Standard',R("S.settings.label")==='Praktikum');
T('alt: XSS bleibt Text, esc greift',R("esc(S.entries[0].taetigkeit)").indexOf('<')<0);
T('Export/Import-Runde',(()=>{const j=R("JSON.stringify(S)");R("setData(JSON.parse(JSON.stringify(S)))");return R("JSON.stringify(S)")===j;})());
// Prognose + fehlende Tage
R("S.settings.state='HE';S.settings.start='2026-08-04'");
const p=R("proj(100,8,0)");T('Prognose liefert Datum',p&&p.date instanceof Object||p.date!==undefined);
T('missing() ist Array',Array.isArray(R("missing()")));
// Feiertag-Eintrag "trotzdem gearbeitet" blockiert missing nicht
R("S.entries.push({id:'x',date:'2026-12-25',type:'arbeit',start:null,end:null,real:8,off:8,taetigkeit:'',note:''})");
T('Arbeit am Feiertag zählt',R("tot().off")===16);
// Kaputte Settings
R("setData({entries:[{date:'kaputt'}],settings:{state:'XX',end:'abc',label:'   ',workdays:[9]}})");
T('kaputt: Land leer',R("S.settings.state")==='');
T('kaputt: Label Standard',R("S.settings.label")==='Praktikum');
T('kaputt: workdays',R("S.settings.workdays.length")>0);
// render ohne Absturz
try{R("render()");T('render',true);}catch(e){T('render '+e.message,false);}
// Manipulierte Backups dürfen die App nicht lahmlegen
['constructor','__proto__','toString'].forEach(function(n){
 try{R("setData({entries:[],settings:{state:'"+n+"',start:'2026-08-04'}});render();ferienAt('2026-10-10')");T('Land '+n+' wird geleert',R("S.settings.state")==='');}catch(e){T('Land '+n+' stürzt ab: '+e.message,false);}});
R("setData(JSON.parse('{\"entries\":[{\"date\":\"2026-08-05\",\"type\":\"arbeit\",\"off\":1e999}],\"settings\":{}}'))");
T('unendliche Stunden werden 0',R("tot().off")===0);
T('CSV: Formel wird Text',R("typeof csvT==='function'&&csvT('=1+1')")==="'=1+1"&&R("csvT('Regale; Kasse')")==='Regale  Kasse');
// Feiertage 2027 Hessen komplett
R("S.settings.state='HE'");
console.log('HE 2027:',R("JSON.stringify(holSet(2027).full)"));
console.log('ok',ok,'bad',bad);
