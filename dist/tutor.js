// CE124. Each row holds paraphrases, then a short explanation linked to the lesson.
const teachRows=`
vùng nghèo vùng hiếm là gì|lỗ trống electron|pha tạp bán dẫn loại p loại n|vùng nghèo hình thành thế nào tiếp giáp pn|tại sao có vùng nghèo và hạt tải đa số;Khi ghép P với N, electron từ N khuếch tán sang P và tái hợp với lỗ trống. Sát chỗ ghép chỉ còn ít hạt tải tự do, nên gọi là vùng nghèo. Các ion đứng yên tạo điện trường cản sự khuếch tán tiếp theo.
phân cực thuận nghịch ngược|khi nào diode dẫn khóa|vùng nghèo rộng hẹp|anode cathode vak|điốt có dẫn không;Lấy điện thế anode trừ cathode. VAK dương làm hẹp vùng nghèo, VAK âm làm nó rộng ra. Với mô hình silicon sụt áp hằng, kiểm tra giả thiết dẫn bằng cách tính dòng từ A sang K. Nếu ra dòng âm thì phải xét lại trạng thái.
diode là gì|sụt áp qua diode 0,7v|mô hình diode lý tưởng thực tế đầy đủ|vì sao trừ 0.7 v|tính dòng qua điốt|tại sao sau diode còn 11,3v;Diode giống van một chiều. Trong bài tính gần đúng, một diode silicon đang dẫn có chênh lệch A–K khoảng 0,7 V. Đi từ A sang K thì trừ 0,7 V. Đây là giá trị mô hình, điện áp thực còn phụ thuộc dòng và nhiệt độ.
biến áp cuộn dây|chỉnh lưu bán kỳ nửa chu kỳ|điện áp hiệu dụng và đỉnh rms;Biến áp thay đổi điện áp xoay chiều theo tỉ số số vòng dây. Với sóng sin, lấy giá trị hiệu dụng nhân √2 để ra đỉnh. Chỉnh lưu bán kỳ chỉ giữ một nửa mỗi chu kỳ.
chỉnh lưu cầu diode toàn kỳ|vì sao trừ 1.4v có hai diode dẫn|d1 d4 d2 d3|tần số gợn;Trong mạch cầu, một diode dẫn từ đầu nguồn cao hơn tới tải, một diode đưa dòng về đầu thấp hơn. Vì vậy mỗi lượt mất khoảng 2 × 0,7 = 1,4 V. Khi nguồn đổi dấu, cặp dẫn thay đổi nhưng dòng qua tải vẫn cùng chiều.
piv điện áp ngược nghịch cực đại|chọn diode chịu áp ngược;Ở thời điểm diode bị khóa, tính VK − VA. Giá trị lớn nhất trong cả chu kỳ là PIV cần chịu. Hãy xác định mạch cầu, bán kỳ hay có điểm giữa trước khi chọn công thức.
tụ lọc nhấp nhô|độ gợn ripple tụ nạp xả|tại sao tăng c thì giảm gợn;Tụ nạp gần đỉnh sóng rồi cấp điện cho tải lúc diode khóa. Càng tăng C, cùng một lượng điện tích mất đi làm điện áp giảm càng ít. Phải dùng tần số gợn sau chỉnh lưu.
ổn áp diode zener|tính iz dòng qua zener|đánh thủng ngược|zener có tải không tải;Zener làm việc ở vùng đánh thủng ngược để giữ điện áp tải gần VZ. Dòng qua RS chia cho tải và Zener. Nếu tải lấy hết dòng, bạn phải kiểm tra lại điều kiện ổn áp.
transistor bjt là gì|ba cực của transistor npn pnp|base collector emitter vbe vce;BJT có B là cực nền, C là cực thu và E là cực phát. Với NPN ở vùng khuếch đại, một dòng nhỏ đi vào B điều khiển dòng lớn hơn đi vào C. Hai dòng cùng ra ở E. Với PNP chiều dòng đảo lại.
hệ số beta alpha|tính ic ib ie|dòng điện trong bjt;Với NPN ở vùng khuếch đại, lấy IB nhân β để ước lượng IC. Cộng IB và IC để ra IE. Nếu mạch ngoài giới hạn dòng nhỏ hơn dự đoán thì cần xét bão hòa.
so sánh ce cb cc|cấu hình cực chung|đảo pha cùng pha;Tên tầng là chân chung cho cả ngõ vào và ngõ ra trong mạch tín hiệu. CE chung emitter thường đảo pha. CC chung collector và CB chung base thường cùng pha ở dải giữa.
vùng hoạt động bão hòa ngắt bjt|phân biệt ngắt tích cực bão hòa|khi nào transistor bão hòa;Trước tiên kiểm tra B–E có dẫn không. Nếu dẫn, tính thử βIB rồi so với dòng tối đa mà nguồn và điện trở cho phép. Khi giá trị thử vượt giới hạn, dùng mô hình bão hòa.
đường tải tĩnh điểm q|xác định điểm làm việc|vceq icq;Điểm Q là cặp điện áp và dòng khi chưa có tín hiệu xoay chiều. Vẽ đường tải từ hai trường hợp IC bằng 0 và VCE bằng 0. Giao với đặc tuyến ứng với dòng phân cực là Q.
transistor công tắc|bjt làm khóa đóng cắt;Mạch NPN có tải ở collector cho đầu ra cao khi transistor ngắt và thấp gần VCEsat khi đóng bão hòa. Kiểm tra dòng base đủ lớn trước khi kết luận.
bjt phân cực cố định|điện trở rb vbb;Viết vòng từ VBB qua RB, mối nối B–E về mass. Nếu emitter nối mass và B–E dẫn, điện áp trên RB bằng VBB trừ VBE. Từ IB mới tính IC rồi kiểm tra VCE.
tại sao cần re ổn định nhiệt|điện trở cực phát hồi tiếp;Khi dòng tăng, điện áp trên RE tăng làm VE tăng. Nếu VB gần cố định thì VBE giảm, đẩy dòng trở xuống. Đó là phản hồi âm giúp ổn định điểm làm việc.
thevenin cầu phân áp bjt|rth vth phân cực chia áp;Nhìn từ B về cầu chia, thay hai điện trở và nguồn bằng nguồn Thévenin nối tiếp RTH. Phải tính đến dòng IB vì bản thân base cũng là một tải của cầu chia.
hồi tiếp cực thu collector|phân cực hồi tiếp từ c;Khi IC tăng, sụt áp trên RC tăng khiến VC giảm. Vì RB nối về C, dòng base giảm theo, giúp kéo IC trở lại.
tín hiệu nhỏ mô hình ac|r'e rpi điện trở động|vì sao 25mv;Giải DC để có IE trước. Với tín hiệu nhỏ ở nhiệt độ phòng, lấy khoảng 25 mV chia IE để ra điện trở vi sai r′e. Dùng mV và mA sẽ được Ω.
độ lợi ce|tại sao ce đảo pha|tụ bypass nối tắt re;Khi điện áp base tăng một ít, IC tăng. Sụt áp trên RC tăng làm VC giảm, vì vậy CE có độ lợi áp âm. Khi tính độ lợi, chỉ giữ phần RE không bị tụ nối tắt ở tần số đang xét.
trở kháng vào ra độ lợi công suất|rin rout tải nguồn;Nguồn tín hiệu có điện trở trong. Nó và Rin tạo bộ chia áp nên điện áp đến base có thể nhỏ hơn điện áp nguồn. Phải tính điện áp này trước khi nhân độ lợi tầng.
cc bám áp emitter follower|khuếch đại cực thu chung;Khi VB thay đổi, VE thay đổi gần bằng như vậy. Tầng CC có độ lợi áp gần 1, trở kháng vào cao và trở kháng ra thấp nên thích hợp để đệm.
fet jfet là gì|dòng cổng ig gate drain source|tại sao ig bằng 0|so sánh bjt và fet;JFET dùng điện áp G–S để điều khiển dòng qua kênh D–S. Mối nối cổng được phân cực ngược nên dòng IG rất nhỏ. BJT cần tính dòng base, còn với JFET thường có thể coi IG bằng 0.
shockley idss|tính id jfet vgs off|điện áp ngắt kênh;Với JFET kênh N ở miền áp dụng, VGS bằng 0 cho ID xấp xỉ IDSS. Khi VGS tiến về VGS(off) âm, kênh hẹp dần, dòng giảm về 0. Giữ cả dấu âm khi thay vào công thức.
tự phân cực fet|chọn loại nghiệm jfet|rs vgs âm;Khi VG bằng 0, dòng ID nâng VS lên nên VGS âm. Thế VGS = −ID·RS vào Shockley. Loại nghiệm nằm ngoài khoảng điện áp điều khiển hợp lệ và kiểm tra lại VDS.
cầu chia áp fet|phân cực jfet chia áp;Tính VG từ bộ chia vì IG gần bằng 0. Sau đó trừ điện áp VS = ID·RS. Dùng VGS vừa tìm để kiểm tra dòng kênh, không dùng trực tiếp VG.
nguồn chung fet|độ hỗ dẫn gm;gm cho biết ID đổi bao nhiêu khi VGS thay đổi nhỏ quanh điểm Q. Dòng máng tăng làm điện thế D giảm, vì vậy độ lợi tầng nguồn chung thường âm.
d mosfet kênh có sẵn|mosfet loại nghèo suy giảm;D-MOSFET đã có kênh khi VGS bằng 0. Với kênh N, điện áp cổng âm làm nghèo kênh, điện áp dương tăng số hạt dẫn.
e mosfet tăng cường|kênh cảm ứng ngưỡng vth|mosfet là gì;E-MOSFET cần tạo kênh dẫn. Với kênh N, nếu VGS chưa vượt ngưỡng thì coi dòng bằng 0. Chỉ dùng công thức bình phương sau khi kiểm tra cả điều kiện vùng bão hòa.
opamp là gì|khuếch đại thuật toán lý tưởng|vòng hở bão hòa op amp;OpAmp khuếch đại hiệu V+ trừ V−. Độ lợi vòng hở rất lớn nên chỉ cần chênh lệch nhỏ là đầu ra có thể bão hòa. Hai đầu vào lý tưởng không hút dòng.
cmrr đồng pha vi sai|sai số tín hiệu chung;Nếu nhiễu giống nhau xuất hiện ở hai đầu vào, lý tưởng phần hiệu sẽ loại nó. CMRR càng lớn thì khả năng loại tín hiệu chung càng tốt.
khuếch đại không đảo|hồi tiếp âm opamp hai chân bằng nhau|tại sao cộng 1;Ở chế độ tuyến tính có hồi tiếp âm, chân (−) bám điện áp chân (+). Cầu chia từ đầu ra về (−) chỉ lấy một phần điện áp nên đầu ra phải bằng Vin nhân với 1 + Rf/Ri.
mạch đảo opamp|mass ảo là gì|tại sao có dấu âm khuếch đại đảo;Khi chân (+) nối mass và OpAmp có hồi tiếp âm trong miền tuyến tính, chân (−) xấp xỉ 0 V dù không nối mass thật. Dòng qua Ri phải đi tiếp qua Rf. Vì thế điện áp đầu ra đổi dấu.
slew rate gbw|băng thông tốc độ opamp;GBW giới hạn độ lợi ở tín hiệu nhỏ. Slew rate giới hạn tốc độ thay đổi điện áp ra. Tín hiệu có thể nằm trong băng thông nhưng vẫn bị méo khi biên độ quá lớn.
mạch so sánh comparator|chặn áp ngưỡng tham chiếu;So sánh V+ với V−. Nếu V+ cao hơn thì đầu ra lên mức cao, nếu thấp hơn thì xuống mức thấp. Đừng áp đặt hai đầu vào bằng nhau khi mạch so sánh hoạt động.
schmitt trigger hồi tiếp dương|utp ltp hai ngưỡng;Hồi tiếp dương làm ngưỡng phụ thuộc trạng thái đầu ra trước đó. Khi tín hiệu tăng và giảm, nó chuyển mức ở hai giá trị khác nhau nên chống rung do nhiễu.
mạch cộng đảo dac|chuyển đổi số tương tự;Mỗi nguồn đẩy một dòng qua điện trở riêng đến nút mass ảo. Cộng các dòng rồi nhân với −Rf để có điện áp ra.
mạch tích phân|tụ ở nhánh hồi tiếp;Tụ hồi tiếp tích lũy điện tích. Vin không đổi tạo dòng gần như không đổi, vì thế điện áp ra biến thiên tuyến tính theo thời gian. Nhớ cộng điện áp ban đầu.
mạch vi phân|tụ đầu vào đạo hàm;Tụ đầu vào đáp ứng theo tốc độ thay đổi điện áp. Đoạn tín hiệu phẳng cho đầu ra lý tưởng bằng 0. Đoạn dốc càng lớn thì trị tuyệt đối điện áp ra càng lớn.
dao động cầu wien|điều kiện tự dao động;Ở tần số dao động, mạng RC cân bằng trả về một phần ba điện áp và không dịch pha. Khi dao động ổn định, độ lợi khuếch đại cần xấp xỉ 3.
xung vuông tam giác|tạo sóng tam giác;Mạch so sánh có trễ tạo xung vuông. Mạch tích phân biến mỗi mức điện áp cố định thành một đoạn dốc. Chạm ngưỡng kế tiếp thì đầu ra bộ so sánh đảo dấu.
tần số cắt là gì|tại sao trừ 3db 0.707|biên độ và db;Ở mức −3 dB so với dải thông, tỉ số biên độ còn khoảng 0,707. Nếu trở kháng như nhau, công suất tỉ lệ bình phương biên độ nên còn khoảng một nửa.
lọc rc thông thấp thông cao|tính fc|tụ cản tần số nào;Trở kháng của tụ giảm khi tần số tăng. Mạch RC nối tiếp lấy ra trên tụ là thông thấp. Lấy ra trên điện trở là thông cao. Tại fc, độ lớn trở kháng tụ bằng R.
lọc thông dải triệt dải|twin t;Thông dải giữ vùng giữa hai tần số biên. Triệt dải làm yếu vùng giữa và giữ hai phía. Hãy nhìn vị trí đỉnh hoặc hõm trên đồ thị.
bậc lọc độ dốc db dec|mạch lọc tích cực;Mỗi cực thường thêm khoảng 20 dB mỗi decade vào độ dốc tiệm cận. Bộ lọc bậc hai thông thấp giảm khoảng 40 dB khi tần số tăng 10 lần ở xa tần số cắt.
sallen key butterworth|hệ số tắt dần df;Với Sallen–Key thông thấp có cặp R và cặp C bằng nhau, RC đặt tần số riêng. Tỉ số điện trở hồi tiếp đặt hệ số tắt dần. Butterworth bậc hai có DF xấp xỉ √2.
hệ số phẩm chất q|độ chọn lọc băng thông bw tần số trung tâm;Lấy tần số cắt cao trừ tần số cắt thấp để có băng thông. Ở cùng tần số trung tâm, băng thông hẹp hơn tương ứng với Q cao hơn.
mfb đa hồi tiếp|multiple feedback bộ lọc thông dải;Mạch có nhiều đường hồi tiếp qua tụ và điện trở. Với dạng hai tụ bằng nhau của bài học, tính Rp trước rồi tìm tần số trung tâm, Q và băng thông.
`.trim().split('\n').map(r=>r.split(';'))

// Train a sparse multiclass logistic model from paraphrases and CE124 questions.
// TF-IDF cosine neighbors reinforce short terms (PIV, CMRR, JFET...).
let modelCE=null
const qaText=x=>norm(x).replaceAll('β',' beta ').replaceAll('α',' alpha ').replaceAll('ω',' ohm ').replaceAll('µ','u').replaceAll('μ','u').replace(/(\d),(\d)/g,'$1.$2').replace(/di[ -]?ot\b/g,'diode').replace(/op[ -]?amp/g,'opamp').replace(/([de])[- ]?mosfet/g,'$1 mosfet').replace(/(\d)(mv|v|ma|ua|kohm|ohm|k|uf|nf|pf)\b/g,'$1 $2').replace(/[^\w.]+/g,' ').trim()
function eduTokens(s){
let ws=qaText(s).replace(/\b(cho minh|chi minh|giai thich|de hieu|tai sao|nhu the nao|la gi|vi sao|ban oi|minh|toi|nay|vay|voi|nhe|giup|lam sao|cong thuc|vi du|muon hoi|duoc khong|mot chut)\b/g,' ').match(/\b\w+(?:\.\d+)?\b/g)||[]
let ts=[]
ws.forEach((w,j)=>{if(!/^(cua|la|nhu|lam|nao|va|do|thi|se|gi|tai|co|cach|trong|hieu|cho|tu|mot|bi|cac|no|thu|de|ten|hay|di|ra|sao|bao|nhieu|a|oi|the|tinh|ve|mach|dien)$/.test(w))ts.push(w)
if(j&&/^[a-z0-9]/.test(w))ts.push(ws[j-1]+' '+w)})
return [...new Set(ts)]
}
function trainCE(){
let samples=[],df=new Map
ls.forEach(({data:d,id})=>{
let parts=[...teachRows[id][0].split('|'),d[0],d[2],d[7][0],d[8][0],teachRows[id][1],...d[3].split('|'),d[4],d[6]]
for(let t of parts){let words=eduTokens(t);if(!words.length)continue
for(let term of words)df.set(term,(df.get(term)||0)+1)
samples.push({id,words})}
})
let vec=words=>{
let keys=words.filter(x=>df.has(x)).map(x=>[x,(x.includes(' ')?1.34:1)*Math.log(1+samples.length/(1+df.get(x)))])
let a=Math.sqrt(keys.reduce((s,k)=>s+k[1]*k[1],0))||1
return new Map(keys.map(([x,w])=>[x,w/a]))
}
let w=new Map([...df].map(([x])=>[x,new Float32Array(48)]))
function logits(v){let p=new Float64Array(48);for(let [x,a] of v){let row=w.get(x);for(let i=0;i<48;i++)p[i]+=row[i]*a}return p}
for(let ex of samples)ex.v=vec(ex.words)
for(let e=0;e<8;e++)for(let j=0;j<samples.length;j++){
let {id,v}=samples[(j+e*47)%samples.length],p=logits(v),sum=0
for(let k=0;k<48;k++)sum+=p[k]=Math.exp(p[k])
for(let k=0;k<48;k++)p[k]=((k===id?1:0)-p[k]/sum)*.6
for(let [x,a] of v){let row=w.get(x);for(let k=0;k<48;k++)row[k]+=a*p[k]}
}
return query=>{
let tokens=eduTokens(query),v=vec(tokens),p=logits(v),sim=new Float64Array(48)
for(let ex of samples){let dot=0;for(let [x,y] of v)dot+=y*(ex.v.get(x)||0)
sim[ex.id]=Math.max(sim[ex.id],dot)}
let rank=ls.map(({id})=>({id,sim:sim[id],score:p[id]+4*sim[id]})).sort((a,b)=>b.score-a.score)
return {rank,coverage:v.size/Math.max(1,tokens.length)}
}
}
function calcCE(text){
let t=qaText(text),v=t.match(/(\d+(?:\.\d+)?) (m?v)\b/),r=t.match(/(\d+(?:\.\d+)?)\s*(k\s*ohm|kohm|k|ohm)\b/),c=t.match(/(\d+(?:\.\d+)?) (u|n|p)?f\b/)
if(/\b(nghich|nguoc|zener|ly tuong|chinh luu|cau|ac|ge|germani|led|hai diode|2 diode|song song)\b/.test(t)||/[-−]\s*\d/.test(text))return
let u=v?+v[1]/(v[2]==='mv'?1000:1):null,R=r?+r[1]*(r[2].startsWith('k')?1000:1):null
if(R&&c&&+c[1]&&/\b(rc|fc|cat|tan so|loc)\b/.test(t)){
let C=+c[1]*({u:1e-6,n:1e-9,p:1e-12}[c[2]]||1),f=1/(2*pi*R*C)
return [42,`Nếu là bộ lọc RC bậc một, R = ${num(R)} Ω và C = ${num(C*1e9,4)} nF.\n\nfc = 1/(2πRC) ≈ ${num(f,3)} Hz. Tại đây biên độ còn khoảng 70,7% mức dải thông.`]}
if(v&&(R||/nguon|vin|vs |cap |mac vao/.test(t)||u>1&&!/vi sao|tai sao|sut ap|con lai|sau diode/.test(t))&&/\bdiode\b/.test(t)&&!/(?:\d+(\.\d+)? m?v).*?(?:\d+(\.\d+)? m?v)/.test(t)&&u<1000){
let x=Math.max(0,u-.7)
if(/\b(r1|r2|rs)\b/.test(t))return
return [2,`Giả sử nguồn DC ${volt(u)}, một diode Si mắc thuận rồi đến điện trở nối về 0 V.\n\n${x?`Trừ 0,7 V trên diode. Đầu điện trở ở ${volt(u)} − 0,7 V = ${volt(x)}.${R?`\n\nI = ${num(x,5)} V / ${num(R)} Ω ≈ ${amps(x/R*1000)}. Qua điện trở, điện thế về 0 V.`:' Muốn tính dòng cần biết R. Nhập thêm giá trị, chẳng hạn “diode 12 V, R = 2 kΩ”.'}`:'Nguồn chưa vượt mức 0,7 V. Mô hình gần đúng cho I = 0 và điện trở không sụt áp.'}`]}
if(R&&v&&/\b(ohm|dinh luat ohm|dien tro|dong qua r)\b/.test(t)&&!/\b(bjt|fet|opamp|diode|phan ap|r1|r2)\b/.test(t))return [2,`Nếu ${volt(u)} là hiệu điện thế trên chính điện trở ${num(R)} Ω thì I = U/R = ${amps(1000*u/R)}.`]
let beta=t.match(/\bbeta\s*(\d+(?:\.\d+)?)/),base=t.match(/\bib\s*(\d+(?:\.\d+)?) (u|m)?a\b/)
if(beta&&base){let ib=+base[1]*({u:.001,m:1}[base[2]]||1000),ic=+beta[1]*ib
return [9,`Giả sử BJT đang khuếch đại.\n\nIC ≈ β × IB = ${beta[1]} × ${amps(ib)} = ${amps(ic)}.\nIE = IB + IC = ${amps(ib+ic)}.\n\nSo IC với dòng tối đa qua tải để kiểm tra bão hòa.`]}
}
const benchCourse=[4,7,12,13,16,21,23,25,32,34,45,47,2]
function liveCE(q){
if(!bench)return null
let z=bench,{id,v,form,step}=z,b=board(id,true,v,form),list=voltageTrip(z,b),item=list[Math.min(list.length-1,step)],cite=benchCourse[id]
if(id===8&&!(form%2))cite=31
if(/buoc nay|dang xem|o day|nay nghia|vi sao ra so|ket qua nay|giai thich buoc/.test(q))
{
let extra=b.story
if(id===12){
let {x,y,i,rp,r1,r2,ib,ic}=splitNet(v,form)
extra=[
`Que đen đứng yên ở cực âm. Nếu que đỏ ở cùng đó, kết quả bằng 0 V. Dời que đỏ lên cực dương sẽ thấy ${volt(v)}. Trên một dây lý tưởng, mọi điểm có cùng điện thế.`,
i?`Nếu đặt hai que ngay hai đầu diode, que đỏ ở cực dương nguồn và que đen ở A thì số đo là ${volt(v)} − ${volt(x)} = 0,7 V. Giữ que đỏ ở A và chuyển que đen về mass, số đo là ${volt(x)}.`:'Thử tăng nguồn lên 1 V. Khi đó điện áp tại A chỉ còn 0,3 V. Nếu cứ trừ 0,7 V dưới ngưỡng sẽ tính ra dòng âm sai với giả thiết dẫn.',
`Thay hai nhánh song song bằng Rp = (${num(r1)} × ${num(r2)}) / (${num(r1)} + ${num(r2)}) = ${num(rp)} kΩ. Khi đó RS và Rp tạo bộ chia áp. VB = ${num(x)} × ${num(rp)} / (1 + ${num(rp)}) ≈ ${volt(y)}.`,
`Theo định luật Ohm, I₁ = ${num(y,3)} / 3 ≈ ${amps(ib)}, I₂ = ${num(y,3)} / ${num(r2)} ≈ ${amps(ic)}. ${r1===r2?'Hai điện trở bằng nhau nên dòng chia đều.':`Vì R${r1<r2?1:2} nhỏ hơn nên dòng nhánh đó lớn hơn.`}`,
`Hai que trên R1 đo từ B đến mass. Đặt hai que trên R2 vẫn là hai nút đó, nên vẫn đọc ${volt(y)}. Cộng cả hai độ sụt sẽ tính trùng một đoạn của vòng kín.`,
`Không có điện tích tích tụ ở nút dưới trong trạng thái ổn định. Tổng dòng đi vào phải bằng dòng đi ra. Bạn có thể kiểm tra bằng cách cộng ${amps(ib)} với ${amps(ic)}.`,
`Kiểm tra theo nhánh R2 thay cho R1. Sụt áp R2 vẫn bằng ${volt(y)}. Cộng với ${volt(i)} trên RS và ${volt(v-x)} trên diode sẽ trở về đúng điện áp nguồn ${volt(v)}.`
][step]}
return [cite,item.title+'\n'+item.eq+'\n\n'+extra]
}

if(/dien the cac nut|do cac nut|cac diem|tung nut|dien ap cac nut/.test(q))return [cite,'Điện thế theo mốc trên hình\n'+b.nodes.map(([s,x])=>s+' = '+volt(x)).join('\n')+'\n\nLấy số tại que đỏ trừ số tại que đen để đo giữa hai nút.']
if(/dong tung nhanh|chia dong|dong (dien )?(duoc )?chia|dong cac nhanh|mach nay|dong dien tung nhanh|phan nhanh|dong qua tung nhanh/.test(q))return [cite,b.story+'\n\n'+b.branches.map(([s,x],j)=>s+' = '+amps(Math.abs(x))+(Math.abs(x)>1e-8?' · '+branchNote(id,form,b.branches,j).split('từ ')[1]:'')).join('\n')]
if(id===12&&/\b(r1 r2|r1 va r2|nut [ab]|tai [ab]|qua rs|qua r1|qua r2|tai r1|tai r2|phan ap|chia ap|5.65)\b/.test(q)){
let {i,y,x,ib,ic,r2,rp}=splitNet(v,form)
return [2,`Tại nguồn ${volt(v)}, A ở ${volt(x)}. R1 ∥ R2 = ${num(rp)} kΩ.\n\nI = VA / (RS + R1 ∥ R2) = ${amps(i)}. Vậy VB = VA − I × RS = ${volt(y)}.\n\nHai nhánh cùng có ${volt(y)}. Chia cho 3 kΩ được I₁ = ${amps(ib)}. Chia cho ${num(r2)} kΩ được I₂ = ${amps(ic)}.`]}
return null
}

function tutorReply(question,ctx,last,quiz){
let q=qaText(question).replace(/\.+$/,''),topic=last??ctx,byId=(id,text)=>({id,text})
if(quiz!=null&&/^[abcd1234]$/.test(q)){
let chosen='abcd'.indexOf(q)+1||+q,correct=quiz.order[chosen-1]===1,d=Q(2*quiz.id)
return byId(quiz.id,(correct?'Đúng rồi! ':'Đáp án là '+d[1]+'. ')+d[5].replaceAll('|','\n'))
}
if(/^(hi|hello|xin chao|chao|chao ban|alo|ban la ai|chao thay|chao co|cam on|cam on ban)$/.test(q))return {text:'Mình có thể giải thích kiến thức CE124, đưa ví dụ, kiểm tra nhanh hoặc đọc số trên sơ đồ đang mở. Bạn đang vướng bước nào?'}
let direct=liveCE(q)||calcCE(question)
if(direct)return byId(...direct)
if(/vung (ngheo|hiem)/.test(q)&&/rong|hep|thuan|nguoc|nghich/.test(q))return byId(1,'Khi phân cực nghịch, nguồn kéo electron ở N và lỗ trống ở P ra xa tiếp giáp. Vùng thiếu hạt tải di động vì thế rộng ra. Phân cực thuận đẩy hạt tải về gần tiếp giáp và làm vùng này hẹp lại. Thử kéo VAK từ âm sang dương trong hình vùng nghèo ở bài đầu.')
if(/dong (dien )?(qua|di qua) (dien tro|r )|dien tro (tang|giam)|dinh luat ohm/.test(q)&&!/bjt|fet|opamp/.test(q))return byId(2,'I = U/R. Nếu giữ nguyên điện áp trên điện trở và tăng R gấp đôi thì dòng giảm còn một nửa. Nhưng trong cùng một nhánh nối tiếp, dòng ngay trước và sau điện trở bằng nhau. Điện thế giảm khi đi theo chiều dòng qua điện trở.')
if(/r1 (va )?r2/.test(q)&&!/fet|bjt|chia ap|loc|opamp/.test(q)&&!bench)return {text:'R1 và R2 có vai trò khác nhau tùy mạch. Bạn đang xét bộ chia áp BJT, mạch lọc hay mạch diode 12 V? Mở sơ đồ rồi chọn “Hỏi về bước này” để mình dùng đúng số liệu.'}
if(/diode (co )?(tac dung|dung de|lam gi)/.test(q))return byId(2,teachRows[2][1])
if(/(chia dong|dong (dien )?(duoc )?chia|chia (lam )?(hai|2) nhanh|chia ap|song song|noi tiep|dinh luat (kirchhoff|ohm)|kcl|kvl|dien the la gi|dong dien la gi|dien ap la gi|phan nhanh)/.test(q)&&!/(bjt|jfet|mosfet|zen(er)?|thevenin|opamp|khu(ech)? dai)/.test(q))
return byId(2,`Điện thế là số đo tại một điểm so với mốc. Điện áp giữa A và B là VA − VB. Dòng điện cho biết lượng điện tích đi qua mỗi giây.\n\nNối tiếp thì cùng dòng. Mỗi điện trở sụt I × R. Song song thì hai đầu chung nên cùng áp, dòng mỗi nhánh bằng U/R của nhánh đó. Tổng dòng ra bằng dòng vào nút.\n\nVí dụ, sau diode Si của nguồn 12 V còn 11,3 V. Nếu RS và điện trở tương đương của hai nhánh đều bằng 1 kΩ, mỗi phần nhận 5,65 V.`)
let example=/vi du|minh hoa|lam mau|giai mau|tung buoc/.test(q),formula=/cong thuc|phuong trinh/.test(q),quizMe=/kiem tra (nhanh|minh|thu)|do minh|thu suc|cho cau hoi|trac nghiem/.test(q)
let follow=/^(giai thich( lai| ngan| de hieu| don gian| them| ky hon| ro hon)?|giai thich bai nay|bai nay|cho minh vi du|cho vi du|lay vi du|vi du( cu the| khac| tung buoc)?|de hieu hon|don gian hon|noi ro hon|cong thuc( nao| gi| can nho)?|kiem tra nhanh|kiem tra minh|chi tiet( hon)?|minh chua hieu|tai sao|vi sao|sao vay|sai o dau|diem de nham|cho minh cong thuc|cong thuc bai nay|bai tap|nhac lai|giai thich don gian hon|minh chua hieu bai nay|vi du bang so)$/.test(q)
if(q.includes('bai nay')&&ctx!=null)topic=ctx
let second=null
if(!follow){
if(!modelCE)modelCE=trainCE()
let {rank,coverage}=modelCE(question),[best,next]=rank
let exact={'diode':2,'bjt':8,'fet':22,'jfet':22,'transistor':8,'opamp':29,'mach loc':41,'vung ngheo':0,'phan cuc nguoc':1,'diode zener':7,'zener':7,'ce':10,'cb':10,'cc':21,'mosfet':28,'q':12,'mass ao':32,'dien ap nguong':28,'phan cuc thuan':1}
let key=q.replace(/^(giai thich |cho minh hoi |cho minh |tai sao |vi sao )/,'').replace(/ (la gi|hoat dong the nao)$/,'')
let fixed=Object.hasOwn(exact,key)?exact[key]:null
if(fixed==null&&(/0\.7|0 7/.test(q))&&/diode|tru|sut|silicon/.test(q)&&!/cau |chinh luu/.test(q))fixed=2
if(fixed==null&&/khong dao/.test(q)&&!/ce|cb|cc/.test(q))fixed=31
if(fixed==null&&(best.sim<.17||best.score<1.18||coverage<.09||/thoi tiet|chung khoan|bong da|nam nay|thu do|gia vang|hom nay|nau an/.test(q)))return {text:'Mình chưa xác định được bài CE124 phù hợp. Bạn thêm tên linh kiện, ký hiệu hoặc số liệu nhé. Ví dụ “Vì sao cầu diode sụt 1,4 V?” hoặc “RC thông thấp R = 1 kΩ, C = 100 nF, tính fc”.'}
topic=fixed??best.id
if(fixed==null&&next.score>best.score*.8)second=next.id
}
if(topic==null)return {text:'Bạn muốn hỏi bài nào? Thử nhập “điểm Q”, “vùng nghèo” hoặc “mass ảo”.'}
let row=ls[topic].data
if(quizMe){
let task=row[7],order=shuffle([1,2,3,4])
return {id:topic,quiz:{order,id:topic},text:task[0]+'\n\n'+order.map((o,k)=>'ABCD'[k]+'. '+task[o]).join('\n')+'\n\nChọn A, B, C hoặc D.'}
}
let body=teachRows[topic][1]
if(topic===0&&/lo trong|pha tap|nhom|ban dan loai/.test(q))body=row[3].split('|').slice(0,2).join('\n\n')
else if(example||/bai tap/.test(q))body=row[5].split('|').map((x,i)=>`${i+1}. ${x}`).join('\n\n')
else if(formula)body=row[4]+'\n\n'+body
else if(/de nham|sai o dau/.test(q))body=row[6]
else if(/chi tiet|ro hon|chua hieu|giai thich lai|vi sao$|tai sao$/.test(q))body=row[3].replaceAll('|','\n\n')
else if(/don gian hon|de hieu hon/.test(q))body=row[3].split('|')[0]+'\n\n'+row[6]
else if(/tinh|bao nhieu|he so|do loi|cong thuc/.test(q))body+='\n\n'+row[4]
return {id:topic,text:body,second}
}
let tutorState={last:null,messages:[],quiz:null,context:null}
function tutorContext(){
let [r,p]=location.hash.slice(1).split('/')
if(bench)return bench.id===8&&bench.form%2===0?31:benchCourse[bench.id]
if(r==='lesson'&&ls[+p])return +p
let lab=$('.lab')
if(lab&&lab.dataset)return labMap.indexOf(+lab.dataset.lab)<0?null:labMap.indexOf(+lab.dataset.lab)
return null
}
function syncTutor(){
if(typeof document.getElementById!=='function')return
let box=document.getElementById('tutorBox')
if(box){box.hidden=true;box.querySelector('textarea').value=''}
let st=tutorState
st.context=tutorContext();st.last=null;st.quiz=null
}
function askTutor(seed){
let panel=$('#tutorBox')
if(!panel){
panel=document.createElement('section');panel.id='tutorBox';panel.hidden=true
panel.setAttribute('aria-label','Hỏi AI MạchLab')
panel.innerHTML=`<div class="chatTop row"><span class="avatar"></span><div class="grow"><h3>Hỏi AI · MạchLab</h3><small>Mô hình nhỏ chạy trên thiết bị</small></div>${btn(ic('rotate-ccw',19),'clearChat','square','Cuộc trò chuyện mới')}${btn(ic('x'),'closeChat','square','Đóng hỏi đáp')}</div><div class="chatTopic"></div><div class="chatHistory" role="log"></div><div class="chatIdeas"></div><form class="chatForm"><textarea rows="2" maxlength="400" placeholder="Nhập câu hỏi về mạch…" aria-label="Câu hỏi về CE124" required></textarea><button class="btn" type="submit">Gửi</button></form><small class="fine">Dựa trên 48 bài CE124. Hãy đối chiếu với slide.</small>`
document.body.append(panel)
panel.querySelector('form').addEventListener('submit',e=>{e.preventDefault();sendCE(panel.querySelector('textarea').value)})
panel.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.tagName==='TEXTAREA'){e.preventDefault();sendCE(e.target.value)}})
panel.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b)return
if(b.dataset.a==='closeChat')hideTutor()
if(b.dataset.a==='clearChat'){Object.assign(tutorState,{messages:[],last:null,quiz:null});panel.querySelector('textarea').value='';drawTutor()}
if(b.dataset.ask)sendCE(b.dataset.ask)
})
}
if(!panel.hidden&&!seed)return hideTutor()
if(!modelCE&&typeof requestIdleCallback==='function')requestIdleCallback(()=>{if(!modelCE)modelCE=trainCE()})
if(bench&&bench.mode===1&&!bench.paused)controlRide(2)
if(bench&&bench.sweep)stopSweep()
panel.hidden=false;tutorState.context=tutorContext()
drawTutor()
if(seed)sendCE(seed)
if(!matchMedia('(max-width:650px)').matches)panel.querySelector('textarea').focus()
}
function hideTutor(){let box=$('#tutorBox');if(box){box.hidden=true;$('.askBtn')?.focus({preventScroll:true})}}
function sendCE(text){
text=text.trim().slice(0,400);if(!text)return
let s=tutorState,ans=tutorReply(text,s.context,s.last,s.quiz)
s.quiz=ans.quiz||null
if(ans.id!=null)s.last=ans.id
s.messages.push({user:true,text},ans)
if(s.messages.length>40)s.messages.splice(0,2)
$('#tutorBox textarea').value=''
drawTutor()
}
function drawTutor(){
let p=$('#tutorBox'),s=tutorState,l=ls[s.context],h=p.querySelector('.chatHistory')
p.querySelector('.chatTopic').textContent=bench?getCircuit(bench.id)[0]:l?'Đang học · '+l.data[0]:'Hỏi đáp 6 chương · CE124'
h.innerHTML=`<div class="bubble">Bạn đang vướng chỗ nào? Mình có thể giải thích, lấy ví dụ hoặc hỏi bạn một câu để kiểm tra lại.</div>`+join(s.messages,({user,text,id,second})=>`<div class="bubble ${user?'mine':''}" data-topic="${ls[id]?.c??''}">${esc(text)}${id!=null?`<div class="cite"><b>${esc(ls[id].data[0])}</b><small>${esc(ls[id].data[1].replaceAll('|',' · '))}</small><div class="row">${link('Mở bài','lesson/'+id+'/0','text')}${link('Xem mạch','flow/'+flowsFor[id],'text')}</div>${second!=null?link('Xem thêm · '+esc(ls[second].data[0]),'lesson/'+second+'/0','text'):''}</div>`:''}</div>`)
let topics=s.quiz?['A','B','C','D']:s.last!=null?['Ví dụ từng bước','Công thức cần nhớ','Điểm dễ nhầm','Kiểm tra nhanh']:l?['Giải thích bài này','Cho ví dụ','Kiểm tra nhanh']:['Vùng nghèo là gì?','Diode 12 V, R = 1 kΩ','Mass ảo là gì?']
if(bench&&!s.quiz&&(s.last==null||s.last===s.context))topics=[...(bench.mode===1?['Giải thích bước này']:[]),'Dòng từng nhánh','Điện thế các nút',...topics.slice(0,3)]
p.querySelector('.chatIdeas').innerHTML=join(topics,t=>`<button data-ask="${esc(t)}">${esc(t)}</button>`)
h.scrollTop=h.scrollHeight
let latest=h.lastElementChild
if(latest&&latest.offsetHeight>h.clientHeight-10)h.scrollTop+=latest.getBoundingClientRect().top-h.getBoundingClientRect().top-10
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#popup').open&&$('#tutorBox')&&!$('#tutorBox').hidden)hideTutor()})
