const num=(n,d=2)=>Number(n.toFixed(d)).toLocaleString('vi-VN',{maximumFractionDigits:d}),pi=Math.PI
const wire=(d,stroke='#babfe0',w=2,att='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${att}/>`,mint='#68f1d5',violet='#bfabff',orange='#ffc686',dot=(x,y,r=5,fill=mint)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`,label=(x,y,s,color='#fafaff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" font-weight="600" fill="${color}">${s}</text>`,svg=s=>`<svg viewBox="0 0 480 210" role="img" aria-label="Minh họa thay đổi theo thanh trượt">${s}</svg>`
function plot(fn,fn2,marker,xTitle,yTitle,yMax,ac=false,caption=''){
let x=t=>42+412*t,y=n=>ac?103-71*n/yMax:171-136*n/yMax
let d=f=>Array.from({length:321},(_,i)=>`${i?'L':'M'}${x(i/320).toFixed(1)} ${y(f(i/320)).toFixed(2)}`).join('')
return svg(`<defs><pattern id="sq" patternUnits="userSpaceOnUse" width="34.3" height="34" x="42" y="35"><path fill="none" stroke="#ffffff26" d="M0 34V0H34"/></pattern></defs><rect width="412" height="137" x="42" y="35" fill="url(#sq)"/>`+wire(`M42 30V172M42 ${y(0)}H454`,'#ffffff77',1)+label(44,21,yTitle,mint,'start')+label(448,198,xTitle,'#eef0ff','end')+label(450,21,caption,violet,'end')+label(33,y(0)+5,0,'#adb6d3','end')+label(33,y(yMax)+6,num(yMax,1),'#adb6d3','end')+(fn2?wire(d(fn2),violet,2,'stroke-dasharray="6 5"'):'')+wire(d(fn),mint,3)+(marker!=null?wire(`M${x(marker)} 35V171`,orange,1.6,'stroke-dasharray="3 5"')+dot(x(marker),y(fn(marker)),6,orange):''))
}
const sin=t=>Math.sin(4*pi*t),wave=(f,mag,src=sin,cap='Vào · V')=>plot(f,src,null,'Thời gian','Ra · V',mag,true,cap)
function pn(v){
let w=50-v*33,detail=v>0?'Phân cực thuận':v<0?'Phân cực nghịch':'Cân bằng'
return [svg(`<rect x="34" y="48" width="206" height="117" rx="8" fill="#884886"/><rect x="240" y="48" width="206" height="117" rx="8" fill="#395c9f"/><rect x="${240-w/2}" y="48" width="${w}" height="117" fill="#15182e"/>`+
join([0,1,2,3,4],k=>join([0,1,2],i=>{let j=50+k*27+i%2*9,a=70+i*37;return `<circle cx="${j}" cy="${a}" r="7" fill="none" stroke="#ffd3ea" stroke-width="2"/>`+dot(480-j,a,7,'#92dcff') }))+pnCarriers(v)+label(115,31,'P · Lỗ trống','#ffd3ea')+label(366,31,'N · Electron','#92dcff')+label(240,193,'Vùng nghèo · minh họa định tính')+wire(`M${240-w/2} 168v7h${w}v-7`,orange)),detail+' · '+(v<0?'Vùng nghèo rộng hơn':v>0?'Vùng nghèo hẹp hơn':'Chưa đặt nguồn'),v<-.6]
}
function diode(v,r){
let a=Math.max(0,v-.7)/r,loop='M66 83V47H147l7-9 10 18 10-18 10 18 10-18 10 18 8-9H409V163H66V118'
return [svg(wire(loop)+wire('M66 83V95M46 95H86M66 118V105M54 105H78')+label(38,111,'VS')+label(176,26,num(r)+' kΩ')+`<path d="M292 29L328 47 292 65Z" fill="${a?mint:violet}"/>`+wire('M329 28V66',a?mint:violet,4)+label(280,34,'A')+label(342,34,'K')+label(238,111,'I = '+num(a)+' mA',mint)+label(238,190,'VD = '+num(Math.min(.7,v))+' V')+(a?wire(loop,mint,3,`class="signal" style="animation-duration:${Math.max(.3,1.8/(a+.6))}s"`):'')),a?'Dẫn thuận · '+num(a)+' mA':'Khóa · dòng bằng 0',a>=3.99&&a<=4.01]
}
function rect(v,mode){
let bridge=!!mode,drop=bridge?1.4:.7
return [wave(t=>Math.max(0,(bridge?Math.abs(sin(t)):sin(t))*v-drop),v,t=>v*sin(t)),`Đỉnh ra ${num(v-drop)} V · ${bridge?100:50} Hz`,bridge&&Math.abs(v-1.4-10)<.01]
}
function ripple(c,r){
let tau=r*c*1e-6,f=t=>10*Math.abs(sin(t)),u=0,y=[]
for(let i=-320;i<=320;i++){u=Math.max(f(i/320),u*Math.exp(-.04/320/tau));if(i>=0)y.push(u)}
let vr=10-Math.min(...y)
return [plot(t=>y[Math.round(t*320)],f,null,'40 ms','Sau lọc · V',10,false,'Chỉnh lưu · V'),`Độ gợn ≈ ${num(vr)} V`,vr<=.15]
}
function zener(v,r){
let vz=Math.min(20,v*r/(r+100)),iz=Math.max(0,(v-vz)*10-vz*1000/r),f=t=>Math.min(20,50*t*r/(r+100))
return [plot(f,null,v/50,'Vin từ 0 đến 50 V','Vout · V',25),`Vout ≈ ${num(vz)} V · IZ ≈ ${num(iz)} mA · ${iz<5?'Chưa ổn áp tin cậy':iz>200?'Quá dòng':'Ổn áp'}`,iz>=49.99&&iz<=50.01]
}
function loadLine(ib,beta){
let ic=Math.min(9.8,ib*beta/1000),v=10-ic
return [plot(t=>10*(1-t),null,v/10,'VCE từ 0 đến 10 V','IC · mA',10,false,'Điểm Q màu cam'),`Q (${num(v)} V, ${num(ic)} mA) · ${!ic?'Ngắt':ic>=9.8?'Bão hòa':'Khuếch đại'}`,Math.abs(v-5)<.05]
}
function bias(rb,re){
let ib=11.3/(rb+101*re),ic=ib*100,v=12-ic-ib*101*re,lim=12/(1+1.01*re)
return [plot(t=>lim*(1-t),null,v>=.7? v/12:null,'VCE từ 0 đến 12 V','IC · mA',12,false,'Đường tải DC'),v>=.7?`IB ≈ ${num(ib*1000)} µA · IC ≈ ${num(ic)} mA · VCE ≈ ${num(v)} V`:'Ngoài vùng tác động · tăng RB hoặc RE',Math.abs(v-6)<.15]
}
function gain(x,g){return wave(t=>g*x*sin(t),Math.max(1,Math.abs(g))*x,t=>x*sin(t))}
function ce(i,r){let re=25/i,g=-1000/(re+r);return [gain(.005,g),`r′e = ${num(re)} Ω · Av ≈ ${num(g)} · Đỉnh ra ${num(-5*g)} mV`,Math.abs(g+10)<.1]}
function cc(i,r){let re=25/i,g=r/(re+r);return [gain(1,g),`Av ≈ ${num(g,3)} · Cùng pha`,g>.95]}
function fet(v,idss){const f=t=>idss*t*t;let id=f(1+v/4);return [plot(f,null,1+v/4,'VGS từ −4 đến 0 V','ID · mA',12),`ID = ${num(id)} mA · gm = ${num(idss/2*(1+v/4))} mS`,Math.abs(id-2)<.02]}
function mos(v,th){let f=t=>Math.max(0,6*t-th)**2;return [plot(f,null,v/6,'VGS từ 0 đến 6 V','ID · mA',25),`ID = ${num(f(v/6))} mA · ${v>th?'Đã tạo kênh':'Ngắt'}`,v-th===3]}
function op(x,r,inv){let a=inv?-r:1+r,h=a*x;return [wave(t=>Math.max(-10,Math.min(10,h*sin(t))),10,t=>x*sin(t)),`Av = ${num(a)} · ${Math.abs(h)>10?'Bị cắt đỉnh':'Đỉnh ra '+num(Math.abs(h))+' V'}`,Math.abs(Math.abs(h)-8)<.01]}
function sch(a,b){
let out=-5,y=[],h=b*5
for(let i=-320;i<=320;i++){let x=a*sin(i/320);if(x>h)out=-5;else if(x< -h)out=5;if(i>=0)y.push(out)}
return [wave(t=>y[Math.round(320*t)],6,t=>a*sin(t)),`Ngưỡng ±${num(h)} V · ${a>h?'Có chuyển mức':'Chưa vượt ngưỡng'}`,Math.abs(h-2)<.01&&a>2]
}
function calcRC(f,r,diff){
let k=2*pi*f*r*.001,g=diff?k:1/k
return [wave(t=>(diff?-1:1)*g*Math.cos(4*pi*t),Math.max(1,g)),`Đỉnh ra ${num(g)} V · Lệch pha ${diff?'−':'+'}90°`,Math.abs(g-1)<.04]
}
function wien(r,c){
let f=1e6/(2*pi*r*c)
return [plot(t=>Math.sin(2*pi*f*t*.002),null,null,'2 ms','Ra · V',1,true),`Tần số ${num(f)} Hz`,Math.abs(f-1000)<20]
}
function filter(freq,fc,hp=false,n=1){
let g=f=>1/Math.sqrt(1+(hp?fc/f:f/fc)**(2*n)),fun=t=>g(10**(1+4*t))
return [plot(fun,null,(Math.log10(freq)-1)/4,'10 Hz đến 100 kHz · thang log','Độ lợi',1,false,'Biên độ tương đối'),`|H| = ${num(g(freq),3)} · ${num(20*Math.log10(g(freq)))} dB`,Math.abs(g(freq)-Math.SQRT1_2)<.001]
}
function band(f,q){
let g=f=>1/Math.sqrt(1+q*q*(f/1000-1000/f)**2)
return [plot(t=>g(10**(2+2*t)),null,(Math.log10(f)-2)/2,'100 Hz đến 10 kHz · thang log','Độ lợi',1),`|H| = ${num(g(f),3)} · BW = ${num(1000/q)} Hz`,q===5&&f===1000]
}

const vin=['Biên độ vào','V',.5,5,.5,2],rf=['Điện trở Rf','kΩ',1,10,1,2],rc=[['Tần số','Hz',20,500,10,100],['Điện trở','kΩ',1,5,.1,2]],freq=['Tần số vào','Hz',100,5000,100,500],cut=['Tần số cắt','Hz',500,2500,100,1000]
const labs=[
[0,'Vùng nghèo P–N','Kéo VAK sang phía dương để thấy electron từ N sang P và lỗ trống từ P sang N. Khi phân cực nghịch, vùng nghèo mở rộng. Hình bỏ qua dòng rò và chuyển động nhiệt.',[['VAK','V',-2,.7,.1,0]],pn,'Đặt phân cực nghịch để vùng nghèo rộng hơn khi cân bằng, với VAK dưới −0,6 V.'],
[0,'Dòng qua diode','Mô hình silicon sụt 0,7 V, bỏ qua dòng rò và đánh thủng. Chấm sáng chỉ chiều dòng quy ước.',[['Nguồn VS','V',-3,10,.1,5],['Điện trở','kΩ',.5,5,.5,1]],diode,'Tạo dòng thuận đúng 4 mA. Thử tính VS khi R = 1 kΩ.'],
[0,'Nắn sóng xoay chiều','Sóng vào 50 Hz nét đứt. Chế độ 0 là bán kỳ, 1 là cầu toàn kỳ. Mỗi diode dẫn sụt 0,7 V.',[['Đỉnh vào','V',2,20,.1,8],['Chế độ','',0,1,1,0]],rect,'Tạo sóng 100 Hz với đỉnh 10 V.'],
[0,'Làm phẳng điện áp','Sóng chỉnh lưu 100 Hz có đỉnh 10 V. Mô hình nạp tức thời, xả theo hàm mũ qua tải.',[['Tụ C','µF',50,2000,50,100],['Tải RL','Ω',200,2000,100,500]],ripple,'Giảm độ gợn xuống tối đa 0,15 V.'],
[0,'Ổn áp Zener','Zener lý tưởng 20 V, RS = 100 Ω. Vùng ổn áp quy ước từ 5 đến 200 mA.',[['Nguồn','V',5,50,1,24],['Tải','Ω',200,1000,100,400]],zener,'Chọn nguồn và tải để IZ bằng 50 mA.'],
[1,'Đường tải và điểm Q','NPN với emitter nối đất, VCC = 10 V, RC = 1 kΩ. Mô hình giới hạn IC tại VCEsat = 0,2 V.',[['Dòng IB','µA',0,150,1,20],['Hệ số β','',50,200,10,100]],loadLine,'Đặt Q giữa đường tải để VCE bằng 5 V.'],
[2,'Chọn điện trở phân cực','NPN với RB nối VCC, β = 100, VBE = 0,7 V, RC = 1 kΩ, VCC = 12 V. Đặt RE = 0 để xem phân cực cố định.',[['RB','kΩ',50,900,5,500],['RE','kΩ',0,2,.1,.5]],bias,'Chọn VCE gần 6 V, sai lệch dưới 0,15 V.'],
[2,'Khuếch đại CE','Tín hiệu nhỏ đầu vào 5 mV đỉnh, tải AC tại collector 1 kΩ. Ru là phần điện trở emitter không nối tắt. Dùng 25 mV.',[['Dòng IE','mA',.5,5,.5,1],['Ru','Ω',0,200,5,25]],ce,'Đạt độ lợi xấp xỉ −10. Quan sát dấu của hai sóng.'],
[2,'Bám áp CC','Tầng collector chung, bỏ qua điện trở ra transistor. Re là tải tương đương AC ở cực phát. Sóng chuẩn hóa theo đỉnh vào.',[['Dòng IE','mA',.5,5,.5,1],['Re','Ω',50,2000,50,100]],cc,'Tăng độ lợi lên trên 0,95.'],
[3,'Đặc tuyến JFET','JFET kênh N ở vùng bão hòa, VGS(off) = −4 V. Chấm cam cho biết điểm trên đường Shockley.',[['VGS','V',-4,0,.1,-1],['IDSS','mA',2,12,1,8]],fet,'Tạo dòng máng 2 mA. Thử giữ IDSS ở 8 mA.'],
[3,'Tạo kênh E-MOSFET','MOSFET tăng cường kênh N. Mô hình bình phương với K = 1 mA/V² và VDS đủ lớn.',[['VGS','V',0,6,.1,1],['Ngưỡng','V',1,3,.5,2]],mos,'Tạo dòng 9 mA bằng cách thay đổi độ vượt ngưỡng.'],
[4,'Khuếch đại đảo','Ri = 1 kΩ, giới hạn ngõ ra ±10 V. Sóng nét đứt là đầu vào. Chú ý dấu của điện áp ra.',[vin,rf],(x,r)=>op(x,r,true),'Tạo đỉnh ra 8 V mà không cắt đỉnh.'],
[4,'Khuếch đại không đảo','Điện trở từ đầu đảo xuống đất là 1 kΩ, giới hạn ngõ ra ±10 V.',[vin,rf],(x,r)=>op(x,r,false),'Giữ đỉnh vào 2 V và chỉnh Rf để đỉnh ra 8 V.',(x,r)=>x===2&&r===3],
[4,'So sánh có hồi tiếp dương','Schmitt đảo với mức ra ±5 V và hệ số hồi tiếp β. Khi chưa vượt ngưỡng, giả sử đầu ra bắt đầu ở mức thấp.',[['Đỉnh vào','V',.5,6,.5,1],['β','',0,.9,.1,.6]],sch,'Đặt hai ngưỡng ở ±2 V và tạo sóng vuông.'],
[4,'Tích phân','Tín hiệu sin đỉnh 1 V. Tụ 1 µF hồi tiếp, thành phần DC bằng 0. Mô hình lý tưởng không giới hạn biên độ.',rc,(f,r)=>calcRC(f,r,false),'Chỉnh tần số và R để hai biên độ lệch nhau dưới 4%.'],
[4,'Vi phân','Tín hiệu sin đỉnh 1 V. Tụ 1 µF ở đầu vào. Bỏ qua giới hạn băng thông và bão hòa.',rc,(f,r)=>calcRC(f,r,true),'Chỉnh tần số và R để hai biên độ lệch nhau dưới 4%.'],
[4,'Cầu Wien','Hai nhánh RC dùng R và C bằng nhau từng cặp. Giả sử dao động ổn định, độ lợi khuếch đại bằng 3 và biên độ chuẩn hóa.',[['R','kΩ',5,30,.1,10],['C','nF',5,25,1,10]],wien,'Tạo tín hiệu gần 1 kHz, sai lệch dưới 20 Hz.'],
[5,'RC thông thấp','Trục ngang theo thang logarit. Chấm màu cam là độ lợi tại tần số đang xét. Điện áp ra lấy trên tụ.',[freq,cut],filter,'Đưa tín hiệu đến điểm −3 dB, nơi biên độ còn khoảng 70,7%.'],
[5,'RC thông cao','Mạch RC lấy điện áp ra trên điện trở. Khi tần số tăng, trở kháng của tụ giảm.',[freq,cut],(f,c)=>filter(f,c,true),'Đưa tín hiệu đến điểm −3 dB.'],
[5,'Độ dốc Butterworth','Thông thấp chuẩn hóa với tần số cắt 1 kHz. Độ dốc tiệm cận có độ lớn 20 dB mỗi decade cho mỗi bậc.',[freq,['Bậc lọc','',1,6,1,1]],(f,n)=>filter(f,1000,false,n),'Chọn bậc có độ dốc 40 dB mỗi decade và đo ở tần số cắt.',(f,n)=>f===1000&&n===2],
[5,'Thông dải và hệ số Q','Thông dải bậc hai có đỉnh ở 1 kHz, chuẩn hóa độ lợi cực đại bằng 1.',[freq,['Hệ số Q','',1,10,.5,2]],band,'Đạt băng thông 200 Hz và đặt tín hiệu đúng đỉnh.'],
[3,'Chế độ D-MOSFET','D-MOSFET kênh N, VGS(off) = −4 V, làm việc ở vùng bão hòa. Thử tăng VGS qua 0 V.',[['VGS','V',-4,2,.1,-1],['IDSS','mA',2,8,1,4]],dmos,'Đặt IDSS = 4 mA và làm dòng máng tăng tới 9 mA.'],
[4,'Xung vuông và tam giác','Mạch tích thoát theo Buổi 11, trang 19. Mức so sánh ±8 V, C = 10 nF. Đường nét đứt là đầu ra bộ so sánh.',[['R₁','kΩ',5,25,1,10],['R₂/R₃','',1,5,.5,2]],tri,'Tạo sóng tam giác đỉnh 2 V với tần số 10 kHz.'],
[4,'Cộng điện áp','Mạch cộng đảo có hai điện trở vào và điện trở hồi tiếp bằng nhau. Giả sử ngõ ra chưa bão hòa.',[['V₁','V',-5,5,.5,1],['V₂','V',-5,5,.5,2]],summer,'Tạo điện áp ra −3 V với V₁ dương và V₂ âm.'],
[4,'Độ lợi và băng thông','Mô hình một cực của tầng không đảo. Độ lợi trên đồ thị đã chia cho độ lợi dải thông. Tích độ lợi và băng thông gần như cố định.',[['Độ lợi','',1,100,1,20],['GBW','MHz',1,10,1,1]],bandwidth,'Thiết lập băng thông 100 kHz.']
]
function dmos(v,idss){
let f=t=>idss*(1.5*t)**2
return [plot(f,null,(v+4)/6,'VGS từ −4 đến +2 V','ID · mA',18),`ID = ${num(f((4+v)/6))} mA · ${v<0?'Chế độ nghèo':v>0?'Chế độ tăng cường':'Phân cực 0 V'}`,v===2&&idss===4]
}
function tri(r,b){
let f=b*1e6/(4*r*10),u=t=>f*.0005*t%1,fn=t=>8/b*(Math.abs(4*u(t)-2)-1)
return [plot(fn,t=>u(t)<.5?8:-8,null,'0,5 ms','Tam giác · V',8,true,'Xung vuông · V'),`f = ${num(f)} Hz · Vp = ${num(8/b)} V`,b===4&&r===10]
}
function summer(a,b){
let v=-(a+b)
return [svg(join([a,b,v],(n,i)=>{let y=47+58*i;return label(19,y+5,['V₁','V₂','Vra'][i],i<2?violet:mint,'start')+wire(`M70 ${y}H395`,'#ffffff35')+wire(`M232 ${y}h${n*16}`,i<2?violet:mint,14)+label(470,y+5,num(n)+' V','#fff','end')})+wire('M232 16V194','#fff9',1)),`Vra = −(${num(a)} + ${num(b)}) = ${num(v)} V`,v===-3&&a>0&&b<0]
}
function bandwidth(a,gbw){
let bw=gbw*1000/a
return [plot(t=>1/Math.sqrt(1+(10**(t*5)/bw)**2),null,Math.log10(bw)/5,'1 kHz đến 100 MHz · thang log','Độ lợi tương đối',1,false,'Điểm cắt'),`Băng thông ≈ ${num(bw)} kHz`,bw===100]
}

const labMap=[0,1,1,2,2,2,3,4,5,5,7,5,5,5,6,6,6,6,7,7,7,8,9,9,9,9,9,21,10,11,12,12,11,24,13,13,23,14,15,16,22,17,18,20,19,19,20,20]
function labShell(k,inline){
let [c,t,d,inputs,fn,task]=labs[k]
return `<section class="lab" data-topic="${c}" data-lab="${k}"><div class="row spread">${small('Mô phỏng tương tác')}${btn(ic('rotate-ccw',18),'labreset','square','Đặt lại')}</div><h3>${t}</h3><p>${d}</p><div class="scope"></div><div class="sliders">${join(inputs,([name,unit,min,max,step,value])=>`<label><span class="row spread">${name}<output></output></span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`)}</div>
<div class="mission"><p><b>${S.labwins[k]?'Đã vượt thử thách':'Thử thách'}</b> · ${task}</p><div class="row actions">${btn('Kiểm tra','testlab')}${inline?link('Phòng lab','lab/'+c+'/'+k,'text'):''}</div><div role="status" class="report"></div></div></section>`
}
function updateLab(test=false){
let root=$('.lab'),k=+root.dataset.lab,l=labs[k],values=[...root.querySelectorAll('input')].map((v,i)=>{v.closest('label').querySelector('output').value=num(+v.value)+' '+l[3][i][1];return +v.value})
let [chart,msg,win]=l[4](...values)
if(l[6])win=l[6](...values)
root.querySelector('.scope').innerHTML=chart+`<strong>${msg}</strong>`
root.querySelector('.report').textContent=test?(win?'Đúng rồi! Bạn đã đạt mục tiêu.':'Chưa đạt mục tiêu. Đọc lại kết quả trên đồ thị và thử điều chỉnh nhé.'):''
if(test&&win){S.labwins[k]=1;save(true);celebrate();root.querySelector('.mission b').textContent='Đã vượt thử thách'}
}
function labPage(c,k){
if(labs[k]?.[0]!==c)k=labs.findIndex(l=>l[0]===c)
return `${title('Phòng lab','Kéo thanh trượt để dự đoán, quan sát và kiểm tra kết quả.')}<div class="tabs chips">${join(chapters,(n,i)=>link(n,'lab/'+i,c===i?'on':''))}</div>
${labLink(k<2?12:k===2?0:k===4?1:k===8?5:k===21?7:k===13?9:k===20?11:2*c)}<div class="twocol labNav"><section>${labShell(k,false)}</section><aside><div class="panel"><h3>${chapters[c]}</h3>${join(labs,(l,i)=>l[0]===c?link(ic(S.labwins[i]?'circle-check':'activity',18)+l[1],`lab/${c}/${i}`,'text full '+(i===k?'on':'')): '')}</div>${gameCard(c)}${link('Xem bài học','chapter/'+c,'btn light full')}</aside></div>`
}
