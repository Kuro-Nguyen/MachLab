// Static drawings used in written questions. Labels follow the circuit in each prompt.
function examDiagram(p){
 const kind=p[9], same={z:1,npn:2,jfix:6,jdiv:7,inv:8,sklp:10,mfb:11}
 const tag=s=>s.replace(/aria-label="[^"]*"/,'aria-label="'+esc(p[0])+'"')
 if(Object.hasOwn(same,kind))return tag(board(same[kind],false,0,kind==='inv'?1:0).drawing)
 if(kind==='non')return tag(board(8).drawing.replace('>Ri<','>Rg<'))
 let a='',b=''
 const w=d=>{a+='<path stroke="#cbd8f4" stroke-width="2.6" fill="none" d="'+d+'"/>'}
 const t=(x,y,s,c='#ffdfa4')=>{b+='<text class="silk" x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle">'+s+'</text>'}
 const j=(x,y)=>{b+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#ffd090"/>'}
 const ground=(x,y)=>w('M'+x+' '+y+'v6m-14 0h28m-22 6h16m-12 6h8')
 function part(x,y,s,vertical=false,type='r',side=1){
 const shape=type==='r'?'<rect x="-22" y="-8" width="44" height="16" rx="2" fill="#423b76" stroke="#c4b3ff" stroke-width="2"/>':type==='c'?'<path d="M-5 -14v28M5 -14v28" stroke="#77e4fa" stroke-width="3"/>':'<path fill="#cab6ff" d="M-14 -14L11 0 -14 14Z"/><path d="M12 -15v30" stroke="#cab6ff" stroke-width="3"/>'
 b+='<g transform="translate('+x+' '+y+') rotate('+(vertical?90:0)+')"><rect fill="#191e38" x="-'+(type==='r'?22:type==='c'?5:13)+'" y="-5" width="'+(type==='r'?44:type==='c'?10:26)+'" height="10"/>'+shape+'</g>'
 t(x+(vertical?side*35:0),y+(vertical?6:-21),s,'#e7e4ff')
 }
 const r=(x,y,n,s=1)=>part(x,y,n,true,'r',s),c=(x,y,n,v=false)=>part(x,y,n,v,'c'),d=(x,y,n)=>part(x,y,n,false,'d')
 function amp(plus=false){
 b+='<path d="M275 90L390 150 275 210Z" fill="#363763" stroke="#c4b3ff" stroke-width="3"/>'
 t(293,131,plus?'+':'−');t(293,181,plus?'−':'+');w('M390 150H495');t(490,132,'Vo')
 }
 if(kind==='smooth'){
 a=tag(board(0).drawing).replace('</svg>','')
 w('M378 40V260');j(378,40);j(378,260);part(378,150,'C',true,'c',-1)
 return a+b+'</svg>'
 }
 if(kind==='two'){
 w('M50 140H473V215');ground(473,215);t(50,118,'+12 V');part(131,140,'R');d(285,140,'D1');d(412,140,'D2')
 j(215,140);j(350,140);t(215,170,'A');t(350,170,'B')
 }
 if(['ac','half','lp','hp','loaded'].includes(kind)){
 const filt=['lp','hp','loaded'].includes(kind)
 w('M50 78H410V238H50');j(410,78);t(404,55,'Vo');t(50,55,kind==='ac'?'u₂ ~':kind==='half'?'+6 V':'Vi')
 ground(50,238)
 if(!filt){d(218,78,'D');r(410,158,'RL')}
 else if(kind==='hp'){c(210,78,'C');r(410,158,'R')}
 else{part(200,78,'R');c(410,158,'C',true);if(kind==='loaded'){w('M295 78V238');j(295,78);j(295,238);r(295,158,'RL')}}
 }
 if(kind==='center'){
 w('M88 55H346V215H88M88 55V215M346 135H451V240M88 135H134V240')
 t(59,60,'A');t(59,141,'M');t(59,220,'B');d(228,55,'D1');d(228,215,'D2');j(346,135);j(88,135);r(451,189,'RL');t(454,115,'Vo')
 for(let y of [95,175]){b+='<circle cx="88" cy="'+y+'" r="21" fill="#363763" stroke="#c4b3ff" stroke-width="2"/>';t(88,y+6,'∿')}
 ground(451,240);ground(134,240)
 }
 if(['ce','cc','split','re','divider','feedback','jself','jload','dmos','emos'].includes(kind)){
 let fet=['jself','jload','dmos','emos'].includes(kind),mos=['dmos','emos'].includes(kind)
 let bias=['divider','ce','cc','split','jload','emos'].includes(kind),ac=['ce','cc','split','jload'].includes(kind)
 w('M309 30V100M309 166V272M157 133H262')
 t(309,21,fet?'VDD':'VCC');t(237,119,fet?'G':'B');t(332,94,fet?'D':'C');t(283,181,fet?'S':'E');ground(309,272)
 if(!fet){
 w('M262 111V155M262 122L309 100M262 144L309 166')
 b+='<path d="M308 166l-18 -1 7 -13Z" fill="#63e2ba"/>'
 }else{
 w('M262 111V155M309 100V113H276M309 166V153H276')
 w(kind==='emos'?'M276 109v12m0 6v12m0 6v12':'M276 109V157')
 if(!mos){w('M262 133H276');b+='<path d="M275 133l-15 -8v16Z" fill="#63e2ba"/>'}
 else t(388,139,kind==='emos'?'E-MOS':'D-MOS','#7fedd9')
 }
 if(kind!=='cc')r(309,62,fet?'RD':'RC')
 if(bias){w('M309 30H157V272');r(157,78,'R1',-1);r(157,218,'R2',-1);j(157,133);ground(157,272)}
 else if(kind==='feedback'){w('M157 133V92H309');j(309,92);part(218,92,'RB')}
 else if(kind==='re'){w('M43 133H157');part(120,133,'RB');t(45,111,'VBB')}
 else{w('M157 133V272');r(157,205,'RG',-1);ground(157,272)}
 if(kind==='split'){r(309,200,'Ru',-1);r(309,248,'Rb',-1)}
 else if(!mos&&kind!=='feedback')r(309,221,fet?'RS':'RE',-1)
 if(ac){
 w('M24 133H157');t(30,111,'vs');part(65,133,fet?'Rsig':'Rs');c(115,133,'Ci')
 const y=kind==='cc'?176:92
 w('M309 '+y+'H467V272');j(309,y);c(399,y,'Co');t(471,y-18,'vo');r(467,230,'RL');ground(467,272)
 if(kind!=='cc'){const z=kind==='split'?224:176;w('M309 '+z+'H382V272');j(309,z);c(382,(272+z)/2,fet?'Cs':'Ce',true);ground(382,272)}
 }
 }
 if(['open','sum','schmitt','integral','diff'].includes(kind)){
 amp();w('M54 125H275');t(52,105,kind==='open'?'v−':kind==='sum'?'V1':'Vi')
 if(kind==='open'){w('M54 175H275');t(54,204,'v+')}
 else if(kind==='schmitt'){
 w('M275 175H213V252H442V150M213 252H66V269');ground(66,269);j(213,252);j(442,150);part(330,252,'R1');part(132,252,'R2')
 }else{
 w('M275 175H240V254M205 125V52H440V150');ground(240,254);j(205,125);j(440,150);t(219,110,'N')
 if(kind==='integral')c(330,52,'Cf');else part(330,52,'Rf')
 if(kind==='diff')c(130,125,'Ci');else part(130,125,kind==='sum'?'R1':'Ri')
 if(kind==='sum'){w('M54 214H205V125');t(52,195,'V2');part(130,214,'R2')}
 }
 }
 if(kind==='skhp'){
 amp(true);w('M24 125H275M120 125V52H453V150M226 125V253M275 175H253V228H453M453 150V271')
 j(120,125);j(226,125);j(453,150);j(453,228);c(72,125,'CA');c(171,125,'CB')
 part(279,52,'RA');r(226,194,'RB',-1);r(453,189,'R1');r(453,250,'R2');ground(226,253);ground(453,271);t(24,104,'Vi')
 }
 return '<svg viewBox="0 0 540 300" class="netsvg" role="img" aria-label="'+esc(p[0])+'">'+a+b+'</svg>'
}
