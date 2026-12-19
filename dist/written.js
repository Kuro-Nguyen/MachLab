// Keep links and stored submissions 0–11. ID 12 is reserved for the mixed exam.
const paperChapter=i=>i<12?i>>1:Math.floor((i-13)/8)
const paperNumber=i=>i<12?(i%2?6:1):2+(i-13)%8+Number((i-13)%8>=4)
const paperLevel=i=>paperNumber(i)<=5?'Vận dụng':'Vận dụng cao'
const paperLabel=i=>chapters[paperChapter(i)]+' · Bài '+pad(paperNumber(i))+' · '+paperLevel(i)
const paperIds=papers.map((_,i)=>i).filter(i=>i!==12).sort((i,j)=>paperChapter(i)-paperChapter(j)||paperNumber(i)-paperNumber(j))
const chapterPapers=c=>paperIds.filter(i=>c===-1||paperChapter(i)===c)
let levelW='all'
const refPaper=p=>`<div class="refs">${ic('library',18)} ${esc(p[2]+(p[2].includes('Floyd')?'':' · '+ls[p[8]??2].data[1].split(' | ').at(-1)))}</div>`
let W={},pen=null,wn=0,writing=false
try{W=JSON.parse(localStorage.getItem('machlab-written')||'{}')}catch{}
const writelabel=n=>n===12?'Thi tổng hợp 6 chương':papers[n][0]
const hasTime=w=>w&&!w.done&&w.deadline&&Date.now()>=w.deadline
function storeW(){try{saveLocal('machlab-written',W)}catch{toast('Bộ nhớ đầy. Hãy lưu bài ra giấy trước khi rời trang.')}}
function autoGrade(q,data){return papers[q][5].map(([n,u,val],k)=>{
let str=(data.nums[k]||'').trim().replaceAll('−','-').replace(',','.')
let v=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(str)?Number(str):NaN
return Number.isFinite(v)&&Math.abs(v-val)<=Math.abs(val)*.01+1e-9
})}
const points=(q,d)=>autoGrade(q,d).filter(Boolean).length*2+d.check.filter(Boolean).length
const grade=w=>num(w.ids.reduce((s,q)=>s+points(q,w.data[q]),0)/w.ids.length,2)
function markW(w){w.done=true;w.date=now();w.doneAt=Date.now();storeW();save(true)}
function countW(w){return w.ids.filter(i=>{let d=w.data[i];return d.nums.some(x=>x.trim())||d.txt.trim()||d.paths.length}).length}
function writtenTabs(c){return `<div class="tabs paperTabs">${link(ic('clipboard-check',18)+'Trắc nghiệm','exam','')}${link(ic('pencil-line',18)+'Thi tự luận','written','on')}</div><div class="tabs chips">${join(['Tất cả',...chapters],(t,i)=>link(t,i?'written/c/'+(i-1):'written',i===c+1?'on':''))}</div>`}
function paperLink(c){return link(ic('pencil-line',18)+'Thi tự luận chương này','written/c/'+c,'btn full')}
function writtenIndex(c=-1){
let all=chapterPapers(c),w=W[12],done=all.filter(i=>W[i]?.done).length
let list=all.filter(i=>levelW==='all'||(levelW==='open'?W[i]&&!W[i].done:levelW==='new'?!W[i]:levelW===paperLevel(i)))
return `${title('Luyện thi','60 bài tự luận có sơ đồ mạch và lời giải từng bước. Bạn có thể viết, vẽ và tự chấm phần lập luận.')}${writtenTabs(c)}
${c<0?`<section class="panel paperHero"><div>${small('6 câu · 90 phút')}<h2>Thi tự luận tổng hợp</h2><p>Mỗi chương một bài ngẫu nhiên. Bản nháp được lưu khi bạn làm bài.</p></div>${link(ic('timer')+(w?w.done?'Xem kết quả':'Tiếp tục thi':'Mở đề tổng hợp'),'written/12','btn white')}</section>`:''}
<section class="paperTools"><div class="row spread"><h2>${c<0?'Kho đề tự luận':chapters[c]}</h2><strong>Đã nộp ${done}/${all.length} bài</strong></div>${bar(100*done/all.length)}
<div class="wFilters">${join([['all','Mọi mức'],['Vận dụng','Vận dụng'],['Vận dụng cao','Vận dụng cao'],['new','Chưa làm'],['open','Đang làm']],([v,l])=>`<button type="button" data-a="wfilter/${v}" aria-pressed="${levelW===v}">${l}</button>`)}</div></section>
${list.length?'':`<div class="panel"><p>Không có bài nào với bộ lọc này.</p>${btn('Xem tất cả','wfilter/all','text')}</div>`}
<div class="paperGrid">${join(list,i=>{let p=papers[i],w=W[i],a=paperChapter(i);return link(`<div class="c${a}"><div class="row spread">${small(chapters[a]+' · Bài '+pad(paperNumber(i)))}<small>${ic('clock-3',16)} ${p[1]} phút</small></div><h3>${p[0]}</h3><span class="wLevel ${paperNumber(i)>5?'plus':''}">${paperLevel(i)}</span>${refPaper(p)}<div class="row spread"><span class="hint">${w?w.done?'Xem bài đã nộp · '+grade(w)+'/10':'Đang làm · Tiếp tục':'Mở đề'}</span>${ic('chevron-right',18)}</div></div>`,'written/'+i,'panel paperItem')})}</div>
<p class="subtitle">Bài tự luyện được biên soạn theo slide và giáo trình. MạchLab đề xuất thời gian và thang điểm. Mỗi bài gồm 6 điểm kết quả số và 4 điểm tự đối chiếu.</p>`
}
function introPaper(i){
let m=i===12,p=papers[i]
return `<section class="narrow">${crumb('written','Danh sách đề')}${small((m?'Tổng hợp':paperLabel(i))+' · Thi tự luận')}${title(writelabel(i))}
<div class="panel">${m?'<p>Hệ thống sẽ chọn một bài từ mỗi chương khi bạn bắt đầu. Dùng các nút số để chuyển giữa 6 bài trước khi nộp toàn bộ.</p>':refPaper(p)}
<h3>${ic('timer',22)} ${m?90:p[1]} phút · ${m?'6 bài':'1 bài'} · Thang điểm 10</h3>
<p>Ghi cách làm và hình vẽ trên web hoặc trên giấy. Nhập ba kết quả theo đúng đơn vị cho mỗi bài. Web chấp nhận dấu phẩy hoặc dấu chấm thập phân, sai số tối đa 1%.</p>
<div class="tip">${ic('info',21)}<span>Ba kết quả số được chấm tự động, mỗi kết quả 2 điểm. Bạn tự đánh giá 4 điểm lập luận và hình vẽ theo đáp án. ${m?'Điểm chung là trung bình 6 bài.':''}</span></div>
<p>Thời gian vẫn chạy nếu bạn rời trang. Bài tự lưu và khóa khi hết giờ. Nếu muốn học chậm, hãy luyện không giới hạn thời gian.</p>
<div class="row actions">${btn(ic('play',16)+'Bắt đầu thi','write/'+i)}${btn('Luyện không bấm giờ','free/'+i,'btn light')}</div></div></section>`
}
function startW(i,free){
let ids=i===12?chapters.map((_,j)=>chapterPapers(j)[Math.floor(Math.random()*chapterPapers(j).length)]):[i]
let w=W[i]={ids,pos:0,data:{},done:false,deadline:free?0:Date.now()+(i===12?90:papers[i][1])*60000}
for(let q of ids)w.data[q]={nums:['','',''],txt:'',paths:[],check:[false,false,false,false]}
storeW();render()
}
const ink=paths=>join(paths,d=>`<path d="${esc(d)}"/>`)
function sketch(d,review){
return `<div class="sketch"><div class="row spread"><strong>Vùng vẽ</strong>${!review?btn(ic('rotate-ccw',16)+'Hoàn tác','undo','text'):''}</div><svg viewBox="0 0 600 288" class="sketchArea${review?' fixed':''}" aria-label="Vùng vẽ tay sơ đồ và dạng sóng"><g stroke="#543cbb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">${ink(d.paths)}</g></svg></div>`
}
function paperDiagram(i){
if(i>12)return '<div class="paperFig"><div class="darkboard">'+examDiagram(papers[i])+'<small>Giá trị linh kiện và điều kiện làm việc ghi trong đề.</small></div></div>'
let b=board(i),inv=i===8?board(i,false,10,1):null
return `<div class="paperFig"><div class="darkboard">${b.drawing}<small>${inv?'Không đảo · (a), (c)':i===2?'Mạch ban đầu · RC = 450 Ω':i===9?'Vref = +1 V · Vout tối đa ±10 V':i===1?'Tải RL đang nối':'Các giá trị linh kiện ghi trong đề'}</small></div>${inv?`<div class="darkboard">${inv.drawing}<small>Đảo · (b), (d)</small></div>`:''}</div>`
}
function showQuestion(q){
let p=papers[q]
return `${small(paperLabel(q))}<h2>${p[0]}</h2>${refPaper(p)}<p>${p[3]}</p>${paperDiagram(q)}${join(p[4],(v,j)=>`<p><b>${'ab'[j]})</b> ${v}</p>`)}`
}
function paperEditor(q,d){
return `<h3>${ic('notebook-pen',21)} Bài làm của bạn</h3><small>Viết phương trình, thay số và ghi kết luận. Bản nháp được tự lưu.</small>
<textarea rows="7" id="workText" maxlength="14000" aria-label="Trình bày lời giải" placeholder="a) Xét mạch…&#10;b) Từ kết quả trên…">${esc(d.txt)}</textarea>
<div class="keys">${join(['Ω','µ','β','π','√','²','×','∥','≈','≤','≥','°'],s=>btn(s,'math/'+s,''))}</div>
${sketch(d,false)}
<small>Dùng chuột, bút hoặc ngón tay để vẽ. Nếu làm trên giấy, giữ hình để so với đáp án.</small>
<h3 class="week">Kết quả cần kiểm tra</h3><small>Chỉ nhập số, không ghi đơn vị. Sai số cho phép 1%.</small>
<div class="values">${join(papers[q][5],([t,u],j)=>`<label>${t}<span><input data-value="${j}" type="text" maxlength="28" placeholder="…" value="${esc(d.nums[j])}" autocomplete="off" aria-label="${t}">${u}</span></label>`)}</div>`
}
function modelChart(q){
let graph='',legend=''
if(q===0){let a=12*Math.SQRT2;graph=plot(t=>Math.max(0,Math.abs(a*sin(t))-1.4),t=>a*sin(t),null,'40 ms','Tải · V',18,true,'Nguồn · V');legend='Bốn đỉnh dương sau hai chu kỳ. Nét đứt là điện áp thứ cấp.'}
if(q===2){graph=plot(t=>10*(1-t)/.2,t=>10*(1-t)/.45,.51,'VCE từ 0 đến 10 V','IC · mA',50,false,'450 Ω · nét đứt');legend='Đường xanh là phương án 200 Ω. Chấm cam đặt tại Q mới (5,1 V và 24,5 mA).'}
if(q===3){graph=plot(t=>sin(t)>0?.2:5,t=>sin(t)>0?5:0,null,'Hai chu kỳ','Vout · V',5,false,'Vin · V');legend='Khi Vin ở 5 V, Vout còn khoảng 0,2 V. Khi Vin bằng 0, Vout về 5 V.'}
if(q===9){graph=plot(t=>2*sin(t)>1?10:-10,t=>2*sin(t),null,'2 ms','Vout · V',10,true,'Vin · V').replace('</svg>',wire('M42 95.9H454',orange,1.6,'stroke-dasharray="4 4"')+'</svg>');legend='Nét đứt tím là tín hiệu vào. Đường cam là mức +1 V. Đoạn cao chiếm một phần ba mỗi chu kỳ.'}
if(q===10){graph=plot(t=>1.586/Math.sqrt(1+10**(4*(4*t-2))),null,.5,'0,01fc đến 100fc · log','|H|',2);legend='Biên độ tuyến tính, trục f theo thang log. Điểm cam ở fc có độ lợi 1,12.'}
if(q===11){let f=t=>10**(2*t-1);graph=plot(t=>1.32353/Math.sqrt(1+(4.16274*(f(t)-1/f(t)))**2),null,.5,'0,1f₀ đến 10f₀ · log','|H|',1.5);legend='Đỉnh tại 736 Hz. Hai tần số cắt cách nhau xấp xỉ 177 Hz.'}
if([4,5,6,7].includes(q)){
let ac=q!==4
if(!ac){legend='DC giữ cầu chia áp, RC và RE. Bỏ toàn bộ nhánh mắc nối tiếp tụ cùng các tụ nối tắt vì chúng hở mạch.';graph=dcEquivalent(q)}
else{graph=acEquivalent(q);legend=q===5?'C ở mass AC. Dòng điều khiển tạo điện áp trên RE, đầu ra lấy tại E.':'Cực S ở mass AC. Hai nguồn DC đều có điện áp biến thiên bằng 0.'}
}
return graph?`<div class="scope model">${graph}<small>${legend}</small></div>`:''
}
function dcEquivalent(){
return svg(wire('M50 98H82l6-10 10 20 10-20 10 20 8-10H230M230 73V125M230 88L270 61V54l-10-5 20-6 -20-6 20-6 -10-6V15M230 110L270 132V142l-10 5 20 6 -20 6 20 6 -10 5V185M256 185H284M261 190H279M266 195H274')+label(50,84,'VTH')+label(104,72,'RTH')+label(260,14,'',mint)+label(321,24,'VCC')+label(312,49,'RC')+label(312,163,'RE')+label(203,88,'B')+label(309,102,'NPN',mint)+wire('M258 130L269 132 264 122',mint))
}

function acEquivalent(q){
let cc=q===5,fixed=q===6
let res=(x,name)=>`<rect x="${x-8}" y="89" width="16" height="40" fill="#343661" stroke="${violet}" stroke-width="2"/>`+label(x+33,115,name)
let g=wire('M36 46H178M83 46V170H400M211 170V184M196 184H226M202 190H220M207 196H215M292 46H431M400 46V170M308 46V85M308 133V170'+(fixed?'':'M158 46V170'))+
res(83,fixed?'RG':'R1')+(fixed?'':res(158,'R2'))+res(400,cc?'RE':'RD')+label(52,30,cc?'B · vi':'G · vi')+label(401,30,cc?'E · vo':'D · vo')+
`<circle cx="308" cy="109" r="24" fill="none" stroke="${mint}" stroke-width="2"/>`+wire(cc?'M308 122V96m-7 8 7-8 7 8':'M308 96v26m-7 -8 7 8 7-8',mint)+label(249,115,cc?'βib':'gm·vgs',mint)
if(cc)g+=wire('M178 46H292')+`<rect x="210" y="38" width="48" height="16" fill="#343661" stroke="${violet}" stroke-width="2"/>`+label(234,28,'rπ')
return svg(g)
}
function solution(q,d){
let p=papers[q],g=autoGrade(q,d)
return `<h3>Đối chiếu kết quả</h3>${join(p[5],([n,u,v],j)=>`<div class="scoreRow ${g[j]?'right':'miss'}">${ic(g[j]?'circle-check':'circle-x')}<div class="grow"><b>${n}</b><small>Bạn nhập ${esc(d.nums[j]||'—')} ${u}</small></div><b>${num(v,4)} ${u}</b></div>`)}
<details><summary>Xem lại phần trình bày của bạn</summary><p class="note">${esc(d.txt||'Chưa ghi lời giải trên web.')}</p>${d.paths.length?sketch(d,true):''}</details>
<h3 class="week">Lời giải từng bước</h3><ol>${join(p[6],([t,s])=>`<li><b>${t}</b><br>${s}</li>`)}</ol>${modelChart(q)}
<div class="rubric"><h3>Tự đối chiếu lập luận</h3><p>Tích mỗi ý bạn đã làm đúng trước khi xem đáp án. Mỗi ý được 1 điểm.</p>${join(p[7],(t,k)=>`<label><input type="checkbox" data-criterion="${k}" ${d.check[k]?'checked':''}><span>${t}</span></label>`)}<p id="selfScore"></p></div>
<div class="row actions">${link(ic('book-open',18)+'Ôn lại bài học','lesson/'+(p[10]??p[8])+'/0','text')}</div>`
}
function scoretext(w){
let d=w.data[w.ids[w.pos]],g=autoGrade(w.ids[w.pos],d)
return `Kết quả số ${2*g.filter(Boolean).length}/6 · Tự chấm ${d.check.filter(Boolean).length}/4`
}
function writePage(i,c){
if(i===undefined||i==='c'||!Number.isInteger(+i)||+i<0||+i>=papers.length)return writtenIndex(i==='c'&&chapters[c]?c:-1)
wn=+i
let w=W[wn]
if(!w)return introPaper(wn)
if(hasTime(w))markW(w)
writing=true
let q=w.ids[w.pos],d=w.data[q],t=w.done?'Đã nộp · '+w.date:w.deadline?'Đang thi':'Không giới hạn giờ'
return `${crumb('written','Danh sách đề')}<div class="writingTop"><div class="row spread"><strong>${t}</strong>${w.done?`<strong id="wGrade">${grade(w)}/10</strong>`:w.deadline?`<strong id="time">${timeText(Math.max(0,Math.ceil((w.deadline-Date.now())/1000)))}</strong>`:ic('pencil-line')}
${w.done?btn('Làm lại','redo','text'):btn('Nộp bài','handin','btn')}</div>
${w.ids.length>1?`<div class="paperJumps">${join(w.ids,(a,j)=>btn(`${j+1} · ${chapters[paperChapter(a)]} ${w.done?`<span id="pt${j}">${points(a,w.data[a])}/10</span>`:w.data[a].nums.every(x=>x.trim())?'✓':''}`,'wp/'+j,w.pos===j?'on':''))}</div>`:''}</div>
<div class="paperLayout" data-topic="${paperChapter(q)}"><section class="panel problem">${showQuestion(q)}
${w.done?`<div class="tip">${ic('info',21)}<span>Điểm gồm phần số tự động và phần bạn tự đánh giá. ${w.ids.length>1?'Điểm đầu trang là trung bình 6 bài.':''}</span></div>${q<12?explorer(q):''}`:''}
</section><section class="panel workPad">${w.done?solution(q,d):paperEditor(q,d)}
<div class="row actions">${w.pos?btn('Câu trước','wp/'+(w.pos-1),'btn light'):''}${w.pos+1<w.ids.length?btn('Câu tiếp theo','wp/'+(w.pos+1)):w.done?link('Chọn đề khác','written'):btn('Nộp và xem lời giải','handin')}</div></section></div>`
}
function activateW(){
if(!writing)return
let w=W[wn]
if(w.done){$('#selfScore').textContent=scoretext(w);return}
if(w.deadline)tick(w.deadline,()=>{markW(w);render();toast('Đã hết giờ. Bài của bạn đã được nộp.')})
}
function currentData(){let w=W[wn];return w.data[w.ids[w.pos]]}
function writtenInput(t){
if(!writing)return
let w=W[wn],d=currentData()
if(hasTime(w)){markW(w);render();return}
if(t.dataset.criterion!=null&&w.done){
d.check[+t.dataset.criterion]=t.checked
$('#selfScore').textContent=scoretext(w)
$('#wGrade').textContent=grade(w)+'/10'
let m=$('#pt'+w.pos);if(m)m.textContent=points(w.ids[w.pos],d)+'/10'
}else if(!w.done&&t.id==='workText')d.txt=t.value
else if(!w.done&&t.dataset.value!=null)d.nums[+t.dataset.value]=t.value
else return
storeW()
}
function writtenAction(a,b){
if(a==='wfilter'){levelW=b;let y=window.scrollY;render();window.scrollTo(0,y);return}
if(a==='write'||a==='free')return startW(+b,a==='free')
if(!writing)return
let w=W[wn],d=currentData()
if(hasTime(w)){markW(w);render();return}
if(a==='wp'){w.pos=+b;storeW();render()}
if(a==='redo')modal('Làm lại đề?',`<p>Lượt mới sẽ thay bài làm và điểm tự chấm của đề này.${wn===12?' Các bài sẽ được chọn ngẫu nhiên lại.':''}</p><div class="row actions">${btn('Bắt đầu thi','write/'+wn)}${btn('Luyện tự do','free/'+wn,'btn light')}</div>`)
if(w.done)return
if(a==='math'){let t=$('#workText');t.setRangeText(b,t.selectionStart,t.selectionEnd,'end');t.focus();writtenInput(t)}
if(a==='undo'){d.paths.pop();$('.sketchArea g').innerHTML=ink(d.paths);storeW()}
if(a==='handin')modal('Nộp bài tự luận?',`<p>Bạn đã ghi bài hoặc nhập số ở ${countW(w)}/${w.ids.length} câu. Sau khi nộp, phần bài làm sẽ khóa để bạn đối chiếu với lời giải.</p><div class="row actions">${btn('Xác nhận nộp','sendW')}${btn('Làm tiếp','close','btn light')}</div>`)
if(a==='sendW'){markW(w);render()}
}
function sketchPoint(t,e){
let p=t.createSVGPoint();p.x=e.clientX;p.y=e.clientY
let a=p.matrixTransform(t.getScreenCTM().inverse())
return [Math.round(a.x),Math.round(a.y)]
}
document.addEventListener('pointerdown',e=>{
if(!writing||W[wn].done||!e.isPrimary||e.button!==0||!e.target.closest('.sketchArea'))return
let t=e.target.closest('.sketchArea'),d=currentData()
if(d.paths.length>=220){toast('Đã hết vùng nhớ cho hình này. Hãy hoàn tác vài nét.');return}
let [x,y]=sketchPoint(t,e)
let a=`M${x} ${y}l.1 0`
d.paths.push(a);t.querySelector('g').insertAdjacentHTML('beforeend',ink([a]));t.setPointerCapture(e.pointerId)
pen={t,d,x,y,id:e.pointerId,node:t.querySelector('g').lastElementChild}
})
document.addEventListener('pointermove',e=>{
if(!pen||e.pointerId!==pen.id)return
let {d,t,node}=pen,k=d.paths.length-1,[x,y]=sketchPoint(t,e)
if(k<0||d.paths[k].length>3500||Math.abs(x-pen.x)+Math.abs(y-pen.y)<2)return
pen.x=x;pen.y=y
d.paths[k]+=`L${x} ${y}`;node.setAttribute('d',d.paths[k])
})
for(let type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,e=>{if(pen&&e.pointerId===pen.id){pen=null;storeW()}})
