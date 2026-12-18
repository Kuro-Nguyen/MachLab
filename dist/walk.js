
const volt=x=>x==null?'Nổi':Math.abs(x)<1e-8?'0 V':Math.abs(x)<.1?num(x*1e3,2)+' mV':num(x,3)+' V'
const amps=x=>Math.abs(x)<1e-8?'0 mA':Math.abs(x)<.1?num(1000*x,2)+' µA':num(x,3)+' mA'
function voltageTrip(z,b){
let {id,v,form}=z,L=[],n=Object.fromEntries(b.nodes.map(a=>[a[0],a[1]])),i=b.branches.map(a=>a[1])
let add=(title,eq,body,...tracks)=>L.push({title,eq,body,tracks})
let leg=(d,start,end=start,k=.5)=>({d,start,end,k})
let at=name=>{let [,a,x,y]=b.nodes.find(t=>t[0]===name);return leg(`M${x} ${y}h0.01`,a)}
let U=t=>volt(n[t]),A=k=>amps(i[k])
if(id===12){
let {x,y,r1,r2,rp,i,ib,ic}=splitNet(v,form)
add('Bắt đầu từ nguồn',`0 V + ${volt(v)} = ${volt(v)}`,'Chọn cực âm làm mốc. Đi qua nguồn từ cực âm lên cực dương, điện thế tăng bằng điện áp nguồn.',leg('M60 245V75',0,v))
add(i?'Qua diode silicon':'Diode chưa dẫn',i?`${volt(v)} − 0,7 V = ${volt(x)}`:`VAK = ${volt(v)} ≤ 0,7 V`,i?'D đang dẫn nên sụt khoảng 0,7 V theo mô hình gần đúng. Nhãn đến A cho biết điện thế còn lại so với cực âm.':'Dòng bằng 0. Toàn bộ điện áp nguồn đặt lên diode. Không trừ cố định 0,7 V khi diode chưa dẫn.',leg('M60 75H202',v,x,.54))
add('Qua điện trở nối tiếp',`VB = ${volt(x)} − ${volt(i)} = ${volt(y)}`,`R1 ∥ R2 = ${num(rp)} kΩ. Dòng chung I = ${num(x)} / (1 + ${num(rp)}) = ${amps(i)}. RS = 1 kΩ nên sụt ${volt(i)}.`,leg('M202 75H350',x,y))
add('Nút B chia dòng',`I = ${amps(ib)} + ${amps(ic)} ≈ ${amps(i)}`,`Hai đầu trên đều ở ${volt(y)}. Mỗi nhánh có cùng điện áp B so với mass. Chia cho ${num(r1)} kΩ và ${num(r2)} kΩ để tìm dòng từng nhánh.`,at('B'),leg('M350 75H480',y))
add('Qua hai nhánh song song',`U₁ = U₂ = ${volt(y)}`,`Nhánh R1 có ${amps(ib)}, nhánh R2 có ${amps(ic)}. Mỗi điện trở hạ từ ${volt(y)} về 0 V. Khi kiểm tra một vòng, chỉ tính một trong hai nhánh.`,leg('M350 75V245',y,0),leg('M480 75V245',y,0))
add('Hai dòng gặp lại',`I về nguồn = ${amps(i)}`,'Dòng từ R2 gặp dòng từ R1 tại dây dưới. Điện thế dọc dây này giữ nguyên ở 0 V.',leg('M480 245H350',0))
add('Về cực âm',`${num(v)} − ${num(v-x)} − ${num(i,3)} − ${num(y,3)} ≈ 0 V`,'Kiểm tra vòng kín bằng định luật Kirchhoff. Tổng các độ sụt áp trên D, RS và một nhánh tải bằng điện áp nguồn.',leg('M350 245H60',0))
}
if(id===0){
let a=n.A>n.B,pos=a?'A':'B',neg=a?'B':'A',p=a?95:355,q=a?355:95
if(n.A==null){
add('Cầu đang khóa',`|uAB| = ${volt(Math.abs(12*Math.SQRT2*Math.sin(v*pi/180)))} ≤ 1,4 V`,'Hai diode nối tiếp chưa đủ áp để dẫn. Chỉ biết hiệu điện thế giữa A và B, chưa có mốc cho từng đầu nguồn so với N.',at('A'),at('B'))
add('Tải không có dòng','uPN = 0 V','Đổi góc pha về 90° hoặc 270° để theo dõi đường dẫn.',leg('M225 40H458V260H225',0))
}else{
add('Nửa chu kỳ '+(a?'dương':'âm'),`U${pos}${neg} = ${volt(n[pos]-n[neg])}`,`Chọn N làm mốc 0 V. Đầu ${neg} thấp hơn N 0,7 V. Nguồn 12 V hiệu dụng có đỉnh 12√2 V. Hình đang dừng ở góc ${v}°.`,leg(`M${q} 150H${p}`,n[neg],n[pos]))
add('Qua '+(a?'D1':'D2'),`${U(pos)} − 0,7 V ≈ ${U('P')}`,'Diode thứ nhất đưa dòng về P, đầu trên của tải.',leg(`M${p} 150L225 40`,n[pos],n.P))
add('Qua tải RL',`${U('P')} / 1 kΩ = ${A(4)}`,'Ở cả hai nửa chu kỳ, dòng qua tải đều đi từ P về N.',leg('M225 40H458V260H225',n.P,0))
add('Về nguồn qua '+(a?'D4':'D3'),`0 V − 0,7 V = ${U(neg)}`,`Một vòng có hai diode dẫn. Tải nhận |uAB| trừ 1,4 V. Hãy đổi góc pha để đổi cặp diode.`,leg(`M225 260L${q} 150`,0,n[neg]))
}}
if(id===1){
add('Nguồn một chiều','Vin = 32 V','Cực âm nối mass. Theo dõi điện thế từ đầu vào qua RS.',at('Vin'))
add('Qua RS','32 V − 120 mA × 100 Ω = 20 V','Dòng qua RS bằng (32 − 20) / 100 = 0,12 A. Zener duy trì 20 V ở nút Ra.',leg('M65 65H253',32,20))
add('Chia dòng tại Ra',`120 mA = ${A(1)} + ${A(2)}`,v?'RL và Zener cùng có 20 V. Tải lấy 20 / 400 = 50 mA, phần còn lại qua Zener.':'Nhánh tải đang hở. Toàn bộ 120 mA qua Zener.',leg('M253 65V248',20,0),...(v?[leg('M253 65H433V248H253',20,0)]:[]))
add('Dây về nguồn','VRa − VZ = 0 V','Hai dòng nhập lại trên dây về cực âm.',leg('M253 248H65',0))
}

if(id===2||id===3){
add('Mạch điều khiển',`VB = ${volt(v)} − ${volt(v-n.B)} = ${U('B')}`,`IB = ${A(0)}. ${i[0]?'Mối nối B–E đang dẫn.':'Mối nối B–E chưa dẫn, RB không sụt áp.'}`,leg('M52 155H223',v,n.B,.55))
add('Mạch collector',`${U('VCC')} − ${volt(n.VCC-n.C)} ≈ ${U('C')}`,`Dòng IC = ${A(1)} tạo sụt áp trên RC. `+b.story,leg('M325 33V108H437',n.VCC,n.C,.21))
add('Từ C qua transistor tới E',`VCE = ${U('C')} − 0 V`,'E nối mass. Điện thế tại C cũng chính là VCE.',leg('M437 108H325V123L295 143V167L325 187V235',n.C,0,.68))
add('Cực phát về mass',`IE = IB + IC ≈ ${A(2)}`,'Hai nguồn dùng chung mốc điện thế. Dòng về ở cực phát bằng tổng hai dòng đi vào B và C.',leg('M325 235V260',0))
}
if(id>=4&&id<=7){
let jt=id>5,h=jt?'D':'C',l=jt?'S':'E',g=jt?'G':'B',s=jt?'VDD':'VCC',k=id===6?2:3
if(id===6)add('Điện thế cực G',`VG = ${U('G')}`,'IG gần bằng 0 nên RG hầu như không có sụt áp. Nguồn phân cực âm đặt G thấp hơn S.',leg('M145 257V155',n.G))
else{
add('Cầu phân áp',`${U(s)} − ${volt(n[s]-n[g])} ≈ ${U(g)}`,`R1 dẫn ${A(0)} đến nút ${g}. ${jt?'Gate gần như không hút dòng.':'Cầu phân áp còn cấp dòng cho base.'}`,leg('M325 33H145V155',n[s],n[g],.78))
add('Nhánh R2',`${A(0)} ≈ ${A(1)} + ${A(2)}`,`R2 nối từ nút ${g} xuống 0 V nên sụt ${U(g)}. Nhánh còn lại nối đến ${jt?'G':'B'}.`,leg('M145 155V263',n[g],0),leg('M145 155H265',n[g]))
}
add('Từ nguồn đến '+h,`${U(s)} − ${volt(n[s]-n[h])} ≈ ${U(h)}`,id===5?'C nối thẳng nguồn nên điện thế hai điểm như nhau.':`Dòng ${A(k)} qua R${h} tạo sụt áp ${volt(n[s]-n[h])}.`,leg('M325 33V108',n[s],n[h]))
add('Qua transistor',`V${h}${l} = ${U(h)} − ${U(l)} ≈ ${volt(n[h]-n[l])}`,`Điện áp điều khiển V${g}${l} = ${volt(n[g]-n[l])}. ${jt?'ID và IS xấp xỉ bằng nhau.':'IE bằng tổng IB và IC.'}`,leg('M325 108V126L295 143V167L325 187V201',n[h],n[l]))
add('Trở về mass',`I${l} = ${A(k+1)}`,id===6?'S nối mass trực tiếp.':`R${l} hạ điện thế từ ${U(l)} về 0 V. Tụ điện được coi như hở mạch khi đã ổn định ở DC.`,leg('M325 201V263',n[l],0))
}
if(id===8){
let inv=form%2
add('Ngõ vào '+(inv?'đảo':'không đảo'),`Vin = ${U('Vin')}`,inv?'Chân (+) nối mass. Hồi tiếp âm trong miền tuyến tính giữ N xấp xỉ 0 V.':'Chân (+) nhận Vin. Hồi tiếp âm giữ chân (−) ở cùng điện thế. Hai đầu vào lý tưởng đều không hút dòng.',at('Vin'))
if(inv){
add('Qua Ri tới mass ảo',`VN = 0 V · I(Ri) = ${A(0)}`,'Dòng được quy ước từ Vin đến N. Dấu âm cho biết dòng thực đi ngược chiều quy ước này.',leg('M45 129H190',n.Vin,0))
add('Qua Rf đến đầu ra',`Vout = −(Rf/Ri) × Vin = ${U('Ra')}`,'Dòng qua Ri tiếp tục qua Rf. Đầu ra có dấu ngược với Vin.',leg('M190 129V45H407V155',0,n.Ra,.47))
}else{
add('Đo ngõ ra',`Vout = (1 + Rf/Ri) × Vin = ${U('Ra')}`,'Chuyển que đo sang đầu ra. Năng lượng ở đây đến từ nguồn nuôi OpAmp.',at('Ra'))
add('Hồi tiếp qua Rf',`VN = V(+) = ${U('N')}`,`Điện áp từ Ra đến N bằng ${volt(n.Ra-n.N)}.`,leg('M407 155V233H190',n.Ra,n.N,.63))
add('Qua Ri về mass',`I(Ri) = I(Rf) = ${A(0)}`,'Đầu vào không hút dòng. Dấu dòng tính theo chiều từ Ra qua bộ chia về mass.',leg('M190 233H73V265',n.N,0,.4))
}}
if(id===9){
add('Mốc ở chân đảo','V(−) = 1 V','Chọn mốc 0 V tại chân dưới của tải. Đo riêng hai đầu vào.',at('Ref'))
add('Đầu vào biến thiên',`V(+) = 2 sin(${v}°) V ≈ ${U('Vin')}`,'Bộ so sánh xét hiệu hai điện áp. Không áp dụng quy tắc hai chân bằng nhau ở đây.',at('Vin'))
add('Ngõ ra bão hòa',`Vout = ${U('Ra')}`,v===30||v===150?'Đúng ngưỡng, hình chọn trạng thái ngay sau khi chuyển mức.':n.Ra>0?'Vin lớn hơn 1 V nên đầu ra ở mức cao.':'Vin thấp hơn 1 V nên đầu ra ở mức thấp.',at('Ra'))
add('Tải về mass',`IRL = ${U('Ra')} / 10 kΩ = ${A(0)}`,'Nếu dòng âm, dòng thực đi từ mass về Ra chứ không đi theo chiều khảo sát.',leg('M409 150V262',n.Ra,0))
}
if(id>=10&&id<=11){
let sk=id===10
add('Điện thế tức thời',`Vin = ${U('In')} · θ = ${v}°`,'Giữ pha cố định để đọc các nút ở cùng một thời điểm. Đổi pha bằng thanh trượt. Dòng âm đi ngược chiều quy ước của nhánh.',at('In'))
add('Đến nút X',`VX = ${U('In')} − (${volt(n.In-n.X)}) ≈ ${U('X')}`,sk?`I(RA) = ${A(0)} là tổng đại số dòng qua RB và CA.`:`I(R1) = ${A(0)} là tổng đại số dòng qua R3, C1 và C2.`,leg(sk?'M36 118H147':'M35 152H145',n.In,n.X))
if(sk){
add('Qua RB đến Y',`VY = ${U('Y')}`,`Dòng ${A(1)} qua RB bằng dòng nạp hoặc xả CB. Chân (+) không nhận dòng.`,leg('M147 118H252',n.X,n.Y))
add('Đo hai phía CB',`UCB = ${U('Y')}`,'Đầu dưới CB nối mass. Dòng qua tụ phụ thuộc vào tốc độ thay đổi điện áp hai đầu tụ.',leg('M252 118V252',n.Y,0))
add('Hồi tiếp về N',`Vout ≈ 1,586 × VY = ${U('Ra')}`,`Tại N đo được ${U('N')}, bằng điện thế tại Y. R2 nối N xuống mass.`,leg('M475 144V210',n.Ra,n.N))
add('Nhánh CA',`UX,Ra = ${volt(n.X-n.Ra)}`,'CA nối X với đầu ra. Điện áp trên CA là hiệu hai điện thế tức thời.',leg('M147 118V38H475V144',n.X,n.Ra,.46))
}else{
add('Nhánh R3 xuống mass',`IR3 = ${A(1)}`,'Đầu dưới R3 ở mốc 0 V. Dấu âm nghĩa là dòng đang đi từ mass lên X.',leg('M145 152V261',n.X,0))
add('Từ X đến chân đảo','VN ≈ 0 V','N là mass ảo. Tụ C2 nối X với N, không nối tắt hai nút này.',leg('M145 152H248',n.X,0))
add('Qua R2 đến đầu ra',`Vout = ${U('Ra')}`,`Dòng qua C2 tiếp tục qua R2. Quy ước từ N đến Ra cho giá trị ${A(4)}.`,leg('M248 152V96H471V178',0,n.Ra,.44))
add('Nhánh C1',`UX,Ra = ${volt(n.X-n.Ra)}`,'Chuyển que về X. C1 nối thẳng tới đầu ra nên điện áp trên nó là VX trừ Vout.',leg('M145 152V37H471V178',n.X,n.Ra,.46))
}}
return L
}

function showRide(z,b){
clearInterval(ride)
let path=voltageTrip(z,b)
z.step=Math.min(path.length-1,z.step)
z.trip=path
let p=path[z.step],pic=$('#schem svg'),root=$('#journey')
if(z.paused&&!z.fraction)z.fraction=1
let atEnd=z.step===path.length-1&&z.fraction>=1
root.innerHTML=`<div class="rideButtons">${btn(ic('rotate-ccw',17),'travel/0','square','Về đầu vòng')}${btn('Trước','travel/-1','btn light')}${btn(ic(z.paused?'play':'pause',16)+(z.paused?(atEnd?'Xem lại':'Phát'):'Dừng'),'travel/2','btn')}${btn('Tiếp','travel/1','btn light')}<strong>${z.step+1} / ${path.length}</strong></div>
<div class="rideTrack">${join(path,({title},i)=>`<button data-a="travel/${10+i}" class="${i===z.step?'at':i<z.step?'past':''}" aria-label="Bước ${i+1} · ${title}" title="${title}"></button>`)}</div>
<div class="rideText" aria-live="polite"><h3>${p.title}</h3><strong>${p.eq}</strong><p>${p.body}</p>${btn(ic('messages-square',17)+'Hỏi về bước này','explain','text')}</div>`
root.querySelector('[data-a="travel/-1"]').disabled=z.step===0
root.querySelector('[data-a="travel/1"]').disabled=z.step===path.length-1
pic.insertAdjacentHTML('beforeend',join(p.tracks,t=>`<path class="routeGlow" d="${t.d}" stroke="#ffcc6d" stroke-opacity=".35" stroke-width="8" stroke-linecap="round" fill="none"/>`)+join(p.tracks,()=>`<g class="traveler"><circle r="13" fill="#ffcb66" opacity=".25"/><circle r="6.5" fill="#ffcf74" stroke="#342b58" stroke-width="2"/><g><path stroke="#ffcb66" stroke-width="2"/><rect x="-54" y="-15" width="108" height="30" rx="10" fill="#ffd27e"/><text text-anchor="middle" y="6" fill="#1c2044" font-size="17" font-weight="800"></text></g></g>`))
if(z.id===12&&z.step>=3&&z.step<=5){
let {ib,ic}=splitNet(z.v,z.form)
pic.insertAdjacentHTML('afterbegin',join([ib,ic],(x,k)=>`<text x="${k?466:332}" y="211" text-anchor="end" font-weight="700" font-size="18" fill="#71ffe0">${amps(x)}</text>`))
}
let lines=[...pic.querySelectorAll('.routeGlow')],tags=[...pic.querySelectorAll('.traveler')],lens=lines.map(t=>t.getTotalLength())
function update(){
let a=Math.min(1,Math.max(0,(z.fraction-.06)/.66)),q=a*a*(3-2*a)
tags.forEach((tag,j)=>{
let {x,y}=lines[j].getPointAtLength(q*lens[j]),{start,end,k}=p.tracks[j],dy=y<52?37:-36,dx=Math.max(56-x,Math.min(484-x,0))
if(j===1&&tags.length>1){let pt=lines[0].getPointAtLength(q*lens[0]);if(Math.abs(pt.x-x)<110&&Math.abs(pt.y-y)<38)dy=(y<249?36:-36)}
tag.setAttribute('transform',`translate(${x} ${y})`)
tag.querySelector('g').setAttribute('transform',`translate(${dx} ${dy})`)
tag.querySelector('path').setAttribute('d',`M0 0L${-dx} ${-dy}`)
tag.querySelector('text').textContent=volt(q<k?start:end)
})
}
update()
if(z.paused)return
let prev=performance.now()
ride=setInterval(()=>{
if(z!==bench||z.mode!==1||!pic.isConnected)return clearInterval(ride)
let t=performance.now(),dt=Math.min(120,t-prev);prev=t
if(document.hidden)return
z.fraction=Math.min(1,z.fraction+dt/(lens.every(x=>x<1)?3300:5100))
update()
if(z.fraction>=1){
if(z.step<path.length-1){z.step++;z.fraction=0}else z.paused=true
drawBoard(true)
}
},32)
}
function controlRide(n){
let z=bench
if(!z||z.mode!==1)return
if(n===2){
if(z.paused&&z.fraction>=1){if(z.step===z.trip.length-1)z.step=0;z.fraction=0}
z.paused=!z.paused
}else{
z.step=Math.max(0,Math.min(z.trip.length-1,n>=10?n-10:n===0?0:z.step+n))
z.paused=true;z.fraction=1
}
drawBoard(true)
}
