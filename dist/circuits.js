const ctl=[
['Góc pha','°',0,360,1,60],['Tải','',0,1,1,1],['VBB','V',0,5,.05,1.7],['Vin','V',0,5,.1,5],
['VCC','V',9,14,.5,12],['VCC','V',4,8,.5,5.5],['VG','V',-4,-1,.1,-1],['VDD','V',12,21,.5,18],
['Vin','mV',-20,20,1,10],['Góc pha','°',0,360,1,70],['Góc pha','°',0,360,1,50],['Góc pha','°',0,360,1,50],['Nguồn DC','V',0,18,.1,12]]
const flowsFor=[12,12,12,0,0,0,0,1,2,2,3,3,2,3,2,4,4,4,4,4,4,5,6,6,7,7,6,7,6,9,8,8,8,8,9,9,8,8,8,8,9,10,10,11,10,10,11,11]
function board(id,live=false,val=ctl[id][5],form=0){
let lines='',parts='',nodes=[],branches=[],story='',hint='',u=val*Math.PI/180,s=Math.sin(u),co=Math.cos(u)
let path=(d,col='#bec9e7',w=2.5)=>`<path d="${d}" stroke="${col}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const txt=(x,y,t,c='#f1f4ff',a='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" class="silk">${t}</text>`
function textAt(...a){parts+=txt(...a)}
function branch(n,d,i){let j=branches.length
branches.push([n,i]);lines+=`<g data-seg="${j}" class="trace">${path(d)}${live&&Math.abs(i)>1e-8?`<path class="march ${i<0?'rev':''}" d="${d}" fill="none" style="--rate:${(1.4-.23*Math.log10(Math.abs(i)+.0001)).toFixed(2)}s"/>`:''}</g>`}
function point(n,x,y,v,dx=0,dy=-13){
nodes.push([n,v,x,y]);parts+=`<circle cx="${x}" cy="${y}" r="4.8" fill="#f4cd89"/>`+txt(x+dx,y+dy,n,'#ffda93')
}
function gnd(x,y){parts+=path(`M${x} ${y}v5m-13 0h26m-21 6h16m-11 6h6`)}
function comp(x,y,t,angle=0,type='r',dx=0,dy=-16){
let face='#191e38',paint='#bcaaff'
let res=`<rect x="-24" y="-8" width="48" height="16" fill="#363265" stroke="${paint}" stroke-width="2.5" rx="3"/>`
let cap=path('M-5 -14v28M5 -14v28','#87e2ff',3)
let dio=`<path d="M-13 -13L12 0 -13 13Z" fill="#bcaaff"/>`+path(type==='z'?'M6 -17L13 -13V13L20 17':'M13 -14V14',paint,3)
let ac=`<circle r="20" fill="${face}" stroke="${paint}" stroke-width="2.5"/>`+path('M-13 0q6 -17 13 0t13 0',paint)
parts+=`<g transform="translate(${x} ${y}) rotate(${angle})"><rect x="${type==='c'?-5:-14}" y="-6" width="${type==='c'?10:28}" height="12" fill="${face}"/>${type==='r'?res:type==='c'?cap:type==='ac'?ac:dio}</g>`+(t?txt(x+dx,y+dy,t):'')
}
const R=(x,y,n,dy=-15)=>comp(x,y,n,0,'r',0,dy),V=(x,y,n,dx=40)=>comp(x,y,n,90,'r',dx,5),C=(x,y,n,angle=0,dx=0,dy=-20)=>comp(x,y,n,angle,'c',dx,dy)
function amp(x,y,plusTop){
parts+=`<path d="M${x} ${y-54}l100 54 -100 54Z" stroke="#beb1ff" stroke-width="2.7" fill="#33355b"/>`+txt(x+17,y-21,plusTop?'+':'−')+txt(x+17,y+31,plusTop?'−':'+')
}
function device(fet=false){
parts+=`<circle cx="310" cy="155" r="45" fill="#202643" stroke="#9786e9" stroke-width="2"/>`+path('M265 155H295M295 127V183',violet,4)
if(fet)parts+=path('M295 130H325V112M295 180H325V198',violet)+`<path fill="${mint}" d="M291 155l-13 -8v16Z"/>`
else parts+=path('M295 143L325 123V112M295 167L325 187V198',violet)+`<path fill="${mint}" d="M324 187l-17 -3 8 -12Z"/>`
}

if(id===12){
let {r1,r2,rp,i,ib,ic,x,y}=splitNet(val,form)
branch('Nguồn','M60 245V75',i)
branch('D','M60 75H202',i)
branch('RS','M202 75H350',i)
branch('R1','M350 75V245',ib)
branch('R2','M350 75H480V245H350',ic)
branch('Dây về','M350 245H60',i)
parts+=`<circle cx="60" cy="160" r="25" stroke="#c8b7ff" fill="#363265" stroke-width="2.5"/>`+path('M60 141V155M53 148H67M53 172H67','#fff',2.5)
textAt(100,166,num(val)+' V',mint,'start')
comp(137,75,'D',0,'d',0,-24)
R(275,75,'RS',-21);V(350,160,'R1',-36);V(480,160,'R2',-36)
point('+',60,75,val,-18,3);point('A',202,75,x,0,27);point('B',350,75,y,-18,26);point('0',60,245,0,-17,6)
parts+=dot(350,245,5,'#ffda93')
gnd(60,245)
hint=`RS = 1 kΩ · R1 = ${num(r1)} kΩ · R2 = ${num(r2)} kΩ`
story=i?`D dẫn. Qua D còn ${num(x)} V tại A. Qua RS còn ${num(y,3)} V tại B. Hai nhánh cùng nối B với mốc 0 V, nên cùng điện áp.`:'D chưa dẫn theo mô hình ngưỡng 0,7 V. Dòng bằng 0, điện trở không sụt áp và A, B cùng ở 0 V.'
}
if(id===0){
let a=12*Math.SQRT2*s,v=Math.max(0,Math.abs(a)-1.4),ia=a>0?v:0,ib=a<0?v:0
branch('D1','M95 150L225 40',ia);branch('D2','M355 150L225 40',ib)
branch('D3','M225 260L95 150',ib);branch('D4','M225 260L355 150',ia)
branch('RL','M225 40H458V260H225',v)
branch('Nguồn','M355 150H95',ia-ib)
comp(160,95,'D1',-40,'d',-24,-18);comp(290,95,'D2',-140,'d',24,-18)
comp(160,205,'D3',-140,'d',-25,25);comp(290,205,'D4',-40,'d',25,25)
comp(225,150,'uAB',0,'ac',0,38);V(458,150,'RL',35)
point('A',95,150,v?(a>0?v+.7:-.7):null,-22,5);point('B',355,150,v?(a>0?-.7:v+.7):null,20,5)
point('P',225,40,v);point('N',225,260,0,0,25)
story=v?(a>0?'D1 và D4 dẫn. A cấp dòng qua P, tải, N rồi về B.':'D2 và D3 dẫn. B cấp dòng qua P, tải, N rồi về A.'):'Cả cầu khóa. A và B đang nổi so với N nên chỉ xác định được điện áp giữa A và B.'
hint=`uAB = ${num(a)} V · uPN = ${num(v)} V · Tải 1 kΩ`
}
if(id===1){
let il=val?50:0
branch('RS','M65 65H253',120);branch('Zener','M253 65V248',120-il)
branch('RL',val?'M253 65H433V248H253':'M253 65H433V92M433 122V248H253',il)
branch('Về nguồn','M253 248H65',120)
R(155,65,'RS');comp(253,155,'Z',-90,'z',-35,6);V(433,162,'RL',38)
point('Vin',65,65,32);point('Ra',253,65,20);point('0',65,248,0,-20,4);gnd(253,248)
if(!val){parts+=path('M433 122l-21 -24',orange);textAt(379,109,'Hở',orange)}
story=val?'Dòng từ RS tách ở nút Ra. Một phần qua RL, phần còn lại qua Zener phân cực nghịch.':'Ngắt RL làm dòng tải bằng 0. Zener nhận toàn bộ 120 mA từ RS.'
hint=`32 V · ${val?'RL = 400 Ω':'Hở tải'} · RS = 100 Ω`
}
if(id===2||id===3){
let k=id===2,cc=k?10:5,rc=k?.45:.82,rb=k?10:68,beta=k?100:125
if(k&&form)rc=.2
let ib=Math.max(0,(val-.7)/rb),lim=(cc-.2)/rc,i=Math.min(lim,ib*beta)
branch('IB','M52 155H265',ib);branch('IC','M325 33V112',i);branch('IE','M325 198V260',ib+i)
R(146,155,'RB');V(325,73,'RC',43)
lines+=path('M325 108H437')
device();point(k?'VBB':'Vin',52,155,val);point('B',223,155,Math.min(val,.7));point('C',437,108,cc-rc*i);point('E',325,235,0,23,5);point('VCC',325,33,cc);gnd(325,260)
hint=`RC = ${num(rc*1000)} Ω · RB = ${rb} kΩ · β = ${beta}`
story=!ib?'Ngắt. Không có dòng collector nên VC bằng VCC.':i>=lim?'Bão hòa. RC đã giới hạn IC, tăng IB hầu như không kéo VC xuống thêm.':'Vùng khuếch đại theo mô hình gần đúng. IE là tổng của IB và IC.'
}
if(id>=4&&id<=7){
let ce=id===4,cc=id===5,j=id===6,bjt=ce||cc,t=ce?150:90,vs=j?15:val,r1=ce?22:cc?10:110000,r2=ce?6.8:cc?4.7:10000,rd=[1,0,1.5,1.8][id-4],re=[.56,1,0,.75][id-4]
let th=vs*r2/(r1+r2),ib=bjt?(th-.7)/(r1*r2/(r1+r2)+(t+1)*re):0,vg=bjt?th-ib*r1*r2/(r1+r2):j?val:th
let ic=bjt?t*ib:j?10*(1+vg/4)**2:(2*(1+vg/3)/(1+Math.sqrt(1+6*(1+vg/3))))**2*6
let ie=ic+ib,i2=j?0:vg/r2,i1=ib+i2
if(!j){
branch('R1','M325 33H145V155',i1);branch('R2','M145 155V263',i2)
V(145,87,'R1',-40);V(145,211,'R2',-40);gnd(145,263)
}else{
branch('RG','M145 155V257',0);V(145,206,'RG',-38);point('VGG',145,257,vg,0,25)
}
branch(bjt?'IB':'IG','M145 155H265',ib)
branch(bjt?'IC':'ID','M325 33V112',ic)
branch(bjt?'IE':'IS','M325 198V263',ie)
if(rd)V(325,72,bjt?'RC':'RD',38)
if(re)V(325,231,bjt?'RE':'RS',-36)
gnd(325,263)
lines+=path('M42 155H145')
C(86,155,'C1');textAt(36,135,'vi')
if(!cc){
lines+=path('M325 108H485');C(413,108,ce?'C3':'C2')
if(ce){branch('RL','M485 108V262',0);V(485,194,'RL',-32);gnd(485,262)}
textAt(487,89,'vo')
}else{lines+=path('M325 201H468');textAt(468,183,'vo')}
if(ce||id===7){branch(ce?'C2':'CS','M325 201H402V263',0);C(402,232,ce?'C2':'CS',90,34,5);gnd(402,263)}
device(!bjt);point(bjt?'VCC':'VDD',325,33,vs);point(bjt?'B':'G',145,155,vg,28,-13)
point(bjt?'C':'D',325,108,vs-rd*ic,27,-11)
point(bjt?'E':'S',325,201,ie*re,-24,3)
point('0',325,263,0,-23,5)
hint=`DC · ${bjt?'VCE':'VDS'} = ${num(vs-rd*ic-ie*re)} V · ${bjt?'VB':'VG'} = ${num(vg,3)} V`
story=bjt?'Ở DC, tụ ghép hở mạch. Dòng qua R1 chia thành dòng base và dòng qua R2. Hai dòng IB và IC hợp lại ở emitter.':'Gate gần như không hút dòng DC. Dòng kênh đi từ D xuống S. Giá trị VGS điều khiển độ lớn dòng này.'
}
if(id===8){
let inv=form===1||form===3,ri=[1,10,12,2.2][form],a=[50,-300,8,-75][form],vi=val/1000,vo=a*vi,vn=inv?0:vi,i=vi/ri
if(inv){
branch('Ri','M45 129H190',i);lines+=path('M190 129H241');R(121,129,'Ri');branch('Rf','M190 129V45H407V155',i);R(301,45,'Rf');lines+=path('M241 181H190V233')
gnd(190,233);point('Vin',45,129,vi);point('N',190,129,vn,-20,-13);point('0',190,233,0,-22,4)
}else{
lines+=path('M45 129H241');point('Vin',45,129,vi)
branch('Rf','M407 155V233H190',i);R(300,233,'Rf')
branch('Ri','M190 233H73V265',i);R(130,233,'Ri')
lines+=path('M190 233V181H241');gnd(73,265);point('N',190,233,vn,0,24);point('0',73,265,0,-20,4)
}
amp(241,155,!inv);lines+=path('M341 155H475');point('Ra',407,155,vo,28,-13)
hint=`Mạch (${'abcd'[form]}) · Ri = ${num(ri)} kΩ · ${inv?'Đảo':'Không đảo'}`
story='N là đầu vào đảo. Hai chân vào không hút dòng. Dòng qua Ri và Rf có cùng độ lớn. Công suất ngõ ra do nguồn nuôi OpAmp cung cấp.'
}
if(id===9){
let vi=2*s,vo=val>=30&&val<150?10:-10
amp(209,150,false)
lines+=path('M85 124H209M85 176H209M309 150H409')
point('Ref',85,124,1);point('Vin',85,176,vi,0,24);point('Ra',409,150,vo)
textAt(145,110,'+1 V');textAt(160,200,'2 sin θ')
if(live){branch('RL','M409 150V262',vo/10);V(409,209,'RL',37);gnd(409,262);point('0',409,262,0,-22,5)}
hint=`Vin = ${num(vi)} V · Vout = ${vo} V`
story='Hai đầu vào không hút dòng. Để nhìn dòng ra, mô phỏng thêm tải 10 kΩ xuống mass. Ngay tại ngưỡng, hình lấy trạng thái sau chuyển mức.'
}
if(id===10){
let K=1.586,p=-co/(3-K),x=p+s/(3-K),o=K*p,ib=x-p,ia=s-x,ifb=p
branch('RA','M36 118H147',ia);R(89,118,'RA')
branch('RB','M147 118H252',ib);R(198,118,'RB')
branch('CA','M147 118V38H475V144',ia-ib);C(305,38,'CA',0,0,-16)
branch('CB','M252 118V252',ib);C(252,196,'CB',90,-38,4);gnd(252,252)
lines+=path('M252 118H320M420 144H504M320 170H299V210H475')
branch('R1','M475 144V210',ifb);V(475,177,'R1',-35);branch('R2','M475 210V270',ifb);V(475,242,'R2',-36);gnd(475,270)
amp(320,144,true);point('In',36,118,s);point('X',147,118,x,-14,28);point('Y',252,118,p,0,-13)
point('Ra',475,144,o,25,-10);point('N',475,210,p,27,4);point('0',252,252,0,-21,5)
hint='Tại f₀ · Vin = 1 V đỉnh · R1 = 586 Ω'
story='N và Y cùng điện thế. Dòng RA tách qua RB và CA. Dòng phía RB nạp hoặc xả CB, không đi vào chân (+).'
}
if(id===11){
let f=736.134628,o=-180/136*s,x=-180/136*co/(2*pi*f*.0018),i1=(s-x)/68,i3=x/2.7,i2=-o/180
branch('R1','M35 152H145',i1);R(86,152,'R1')
branch('R3','M145 152V261',i3);V(145,212,'R3',-39);gnd(145,261)
branch('C1','M145 152V37H471V178',i1-i3-i2);C(300,37,'C1',0,0,-16)
branch('C2','M145 152H248',i2);C(193,152,'C2')
branch('R2','M248 152V96H471',i2);R(350,96,'R2')
lines+=path('M248 152H314M314 204H266V261M414 178H500');amp(314,178,false);gnd(266,261)
point('In',35,152,s);point('X',145,152,x,-17,25);point('N',248,152,0,0,26);point('Ra',471,178,o,28,-16);point('0',266,261,0,-22,5)
hint='Tại f₀ · Vin = 1 V đỉnh · hai tụ 10 nF'
story='N là mass ảo. Dòng qua C2 tiếp tục qua R2 vì đầu vào đảo không nhận dòng. Dòng ở X còn có nhánh R3 và C1.'
}
let drawing=`<svg viewBox="0 0 540 300" class="netsvg" role="img" aria-label="${esc(getCircuit(id)[0])}">${lines}${parts}</svg>`
return {drawing,branches,nodes,hint,story}
}


function splitNet(v,form=0){
let r1=3,r2=[1.5,3,6][form],rp=r1*r2/(r1+r2),x=Math.max(0,v-.7),i=x/(1+rp),y=i*rp
return {r1,r2,rp,i,x,y,ib:y/r1,ic:y/r2}
}
const getCircuit=id=>id===12?['Từ nguồn 12 V đến hai nhánh tải',0,'Ví dụ tự luyện · Buổi 02, tr. 16–25 · Buổi 03, tr. 66–68','Chọn cực âm làm mốc 0 V. Dùng mô hình diode silicon sụt 0,7 V khi dẫn. RS nối tiếp với cụm R1 song song R2. Hãy thử thay R2 rồi quan sát cả số đo tại B lẫn dòng từng nhánh.']:papers[id]
let bench,spin,ride
function labLink(id){return link(ic('circuit-board')+(id===12?'Theo dấu 12 V qua diode và hai nhánh tải':'Khám phá dòng và áp'),'flow/'+id,'btn light full')}
function flowPage(id){
let c=id===12?0:id>>1,p=getCircuit(id)
return `${crumb('lab/'+c,'Phòng lab')}${title('Dòng điện và điện áp','Chọn “Theo dấu áp” để xem điện thế thay đổi khi di chuyển que đo qua từng linh kiện.')}
<div class="tabs chips">${join(chapters,(t,j)=>link(t,'flow/'+2*j,c===j?'on':''))}</div>
<div class="flowLayout" data-topic="${c}"><section>${explorer(id)}</section><aside><div class="panel"><h3>${chapters[c]}</h3>${join(c?[2*c,2*c+1,12]:[12,0,1],j=>link(ic(j===12?'bolt':'activity')+getCircuit(j)[0],'flow/'+j,'sideLink '+(j===id?'here':'')))}</div><div class="panel"><h3>Đọc sơ đồ</h3><p>${p[3]}</p>${refPaper(p)}${id===12?link('Ôn mô hình diode','lesson/2/0','btn light full'):link('Thử sức tự luận','written/'+id,'btn full')}</div></aside></div>`
}
function explorer(id){
let p=getCircuit(id),a=ctl[id],ph=a[1]==='°'
return `<div class="panel bench" data-id="${id}"><h3>${p[0]}</h3>
<div class="tabs viewModes">${join(['Dòng điện','Theo dấu áp','Đo điện áp'],(t,i)=>btn(t,'view/'+i,i===0?'on':''))}</div>
${id===2||id===8||id===12?`<div class="row forms">${join(id===12?['R2 = 1,5 kΩ','R2 = 3 kΩ','R2 = 6 kΩ']:id===2?['450 Ω','200 Ω']:['Mạch (a)','Mạch (b)','Mạch (c)','Mạch (d)'],(t,i)=>btn(t,'variant/'+i,i?'text':'text on'))}</div>`:''}
<div class="darkboard"><div id="schem"></div><div id="readout"></div></div>
<div id="journey" hidden></div><div class="row spread controls"><label class="grow"><span class="row spread"><strong>${a[0]}</strong><output id="level"></output></span><input id="adjust" aria-label="${a[0]}" type="range" min="${a[2]}" max="${a[3]}" step="${a[4]}" value="${a[5]}"></label>
${ph?btn(ic('play',16)+'Quét pha','sweep','btn light'):''}${btn(ic('pause',18),'motion','square','Dừng chuyển động')}${btn(ic('rotate-ccw',17),'zero','square','Đặt lại')}</div>
<section id="switches"></section><p id="principle"></p><small id="physics"></small></div>`
}
function branchNote(id,form,branches,k){
if(k<0)return 'Chọn một nhánh bên dưới để đọc chiều chuyển động.'
let [name,x]=branches[k],dir=[
['A|P','B|P','N|A','N|B','P|N','B|A'],
['Vin|Ra','Ra|mass','Ra|mass','chân dưới Zener|cực âm nguồn'],
['VBB|B','VCC|C','E|mass'],
['Vin|B','VCC|C','E|mass'],
['VCC|nút phân áp','nút phân áp|mass','nút phân áp|B','VCC|C','E|mass'],
['VCC|nút phân áp','nút phân áp|mass','nút phân áp|B','VCC|C','E|mass'],
['VGG|G','G|kênh','VDD|D','S|mass'],
['VDD|nút phân áp','nút phân áp|mass','nút phân áp|G','VDD|D','S|mass'],
form%2?['Vin|N','N|Ra']:['Ra|N','N|mass'],
['Ra|mass'],
['In|X','X|Y','X|Ra','Y|mass','Ra|N','N|mass'],
['In|X','X|mass','X|Ra','X|N','N|Ra'],
['cực âm|cực dương','cực dương|A','A|B','B|mass','B|mass','nút chung dưới tải|cực âm']
][id][k]
if(Math.abs(x)<1e-8||!dir)return `${name} · Dòng bằng 0 theo mô hình tại thời điểm này.`
let [a,b]=dir.split('|')
if(x<0)[a,b]=[b,a]
return `${name} · Dòng quy ước đi từ ${a} về ${b}.`
}
function initBoard(){
clearInterval(spin);clearInterval(ride)
if(!$('.bench'))return
let id=+$('.bench').dataset.id
bench={id,v:ctl[id][5],mode:id===12?1:0,step:0,fraction:0,branch:-1,form:0,red:[2,1,2,2,2,2,3,2,3,2,3,3,2][id],black:[3,2,3,3,3,3,4,3,2,3,5,4,3][id],paused:matchMedia('(prefers-reduced-motion:reduce)').matches,sweep:false}
drawBoard(true)
}
function stopSweep(){clearInterval(spin);bench.sweep=false;let b=$('[data-a="sweep"]');if(b)b.innerHTML=ic('play',16)+'Quét pha'}
function drawBoard(reset=false){
let z=bench,{id,v,mode,form,red,black,paused}=z,a=ctl[id],b=board(id,true,v,form),view=$('#schem')
view.className=['conv','travel','potential'][mode]+(paused?' frozen':'')
view.innerHTML=b.drawing
if(!paused)for(let el of view.querySelectorAll('.march'))el.style.animationDelay=`-${(performance.now()/1000)%parseFloat(el.style.getPropertyValue('--rate'))}s`
if(mode===0&&z.branch>=0)for(let x of view.querySelectorAll('.trace'))x.style.opacity=+x.dataset.seg===z.branch?'1':'.22'
$('#level').textContent=id===1?(v?'Đóng tải':'Hở tải'):num(v)+' '+a[1]
$('#adjust').value=v
$('#principle').textContent=b.story
$('#readout').textContent=b.hint
if(reset){
document.querySelectorAll('.viewModes button').forEach((e,i)=>{e.classList.toggle('on',i===mode);e.setAttribute('aria-pressed',i===mode)})
document.querySelectorAll('.forms button').forEach((e,i)=>e.classList.toggle('on',i===form))
let motion=$('[data-a="motion"]')
motion.innerHTML=ic(paused?'play':'pause',17);motion.title=paused?'Cho hạt chuyển động':'Dừng chuyển động';motion.setAttribute('aria-label',motion.title)
$('#physics').textContent=mode===0?'Chấm xanh đi theo dòng quy ước trên dây. Chọn tên nhánh để làm nổi đường đi.':mode===1?'Nhãn vàng là điện thế tại điểm đo so với mốc 0 V. Chấm xanh chỉ chiều dòng điện. Dây lý tưởng không gây sụt áp.':'Điện áp là chênh lệch điện thế. Đặt que đỏ lên điểm cần đo và que đen lên điểm mốc. Đổi que để kiểm tra dấu.'
if((id===10||id===11)&&mode!==2)$('#physics').textContent+=' Các giá trị là tức thời. Dòng qua tụ liên quan đến tốc độ biến thiên điện áp.'
$('#journey').hidden=mode!==1;$('#switches').hidden=mode===1
motion.hidden=mode===1
if($('[data-a="sweep"]'))$('[data-a="sweep"]').hidden=mode===1
if(mode===1)$('#switches').innerHTML=''
else
if(mode===2){
let select=(t,k,n)=>`<label>${t}<select id="${k}">${join(b.nodes,([name],i)=>`<option value="${i}" ${n===i?'selected':''}>${name}</option>`)}</select></label>`
$('#switches').innerHTML=`<div class="probes">${select('Que đỏ (+)','red',red)}${btn('Đổi que','swap','text')}${select('Que đen (−)','black',black)}</div><div class="reading"></div><div class="voltList"></div>`
}else $('#switches').innerHTML=`<div id="branchNote"></div><div class="branches">${btn('Tất cả','focus/-1',z.branch<0?'on':'')}${join(b.branches,([name],j)=>btn(`${name} <b></b>`,'focus/'+j,z.branch===j?'on':''))}</div>`
}
if(mode===1)return showRide(z,b)
if(mode===0)$('#branchNote').textContent=branchNote(id,form,b.branches,z.branch)
if(mode===2){
let r=b.nodes[red],k=b.nodes[black],dv=r[1]==null||k[1]==null?id===0&&red<2&&black<2?(black-red)*Math.SQRT2*12*Math.sin(v*pi/180):red===black?0:null:r[1]-k[1]
$('#schem svg').insertAdjacentHTML('beforeend',join([k,r],(n,i)=>`<circle cx="${n[2]}" cy="${n[3]}" r="${i?9:14}" fill="none" stroke="${i?'#ff6b78':'#9ab6d6'}" stroke-width="4"/>`))
$('.reading').textContent=`V(${r[0]}) − V(${k[0]}) = ${dv==null?'Chưa có mốc chung':num(dv,4)+' V'}`
$('.voltList').innerHTML=join(b.nodes,([name,t])=>`<span>${name} · ${t==null?'nổi':num(t,4)+' V'}</span>`)
}else document.querySelectorAll('.branches b').forEach((el,i)=>{let m=Math.abs(b.branches[i][1]);el.textContent=m<1e-8?'0':m<.1?num(1000*m,2)+' µA':num(m,3)+' mA'})
}
function benchAction(a,n){
let z=bench
if(!z||!$('.bench'))return
if(a==='travel')return controlRide(n)
if(a==='view'){if(z.mode===n)return;stopSweep();clearInterval(ride);z.mode=n;z.step=0;z.fraction=z.paused?1:0}
else if(a==='variant'){z.form=n;z.branch=-1;z.fraction=z.paused?1:0}
else if(a==='focus')z.branch=n
else if(a==='motion'){z.paused=!z.paused;if(z.paused)stopSweep()}
else if(a==='swap'){[z.red,z.black]=[z.black,z.red]}
else if(a==='zero'){let old=z.mode;initBoard();if(old!==bench.mode)benchAction('view',old);return}
else if(a==='sweep'){
if(z.sweep)return stopSweep()
z.sweep=true;z.paused=false
$('[data-a="sweep"]').innerHTML=ic('pause',16)+'Dừng quét'
spin=setInterval(()=>{if(!$('.bench'))return clearInterval(spin);z.v=(z.v+3)%360;drawBoard()},95)
}else return
drawBoard(true)
}
function benchInput(t){
if(t.id==='adjust'){stopSweep();bench.v=+t.value;bench.fraction=1;if(bench.mode===1)bench.paused=true;drawBoard()}
if(t.id==='red'||t.id==='black'){bench[t.id]=+t.value;drawBoard()}
}
function pnCarriers(v){
if(v<=0)return ''
return join([0,1,2],j=>join([0,1],i=>`<g class="drift" style="--dx:${i?-214:214}px;animation-duration:${2.7-2*v}s;animation-delay:${-j*.7}s"><circle cx="${i?430:50}" cy="${64+j*37}" r="9" fill="${i?'#6cf3fe':'#ffb4ce'}"/><text x="${i?430:50}" y="${69+j*37}" text-anchor="middle" fill="#121933" font-size="15" font-weight="bold">${i?'−':'+'}</text></g>`))
}
