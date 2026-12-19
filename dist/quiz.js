
// Question IDs >=1000 are independent of the original lesson completion flags.
const itemOf=q=>bank[q-1000]
const typesQ=['Lý thuyết','Vận dụng','Trộn hai phần']
const ids4=bank.map((_,i)=>i+1000)
let studyQuiz={seen:{},right:{},miss:{},size:10,open:{},lastKey:null}
try{Object.assign(studyQuiz,JSON.parse(localStorage.getItem('machlab-mcq4')||'{}'))}catch{}
const saveQuiz=()=>{try{saveLocal('machlab-mcq4',studyQuiz)}catch{toast('Bộ nhớ trình duyệt đầy. Hãy giữ trang mở khi đang luyện.')}}
const qClass=q=>itemOf(q)||{l:q>>1,c:ls[q>>1].c,t:q%2}
const qLesson=q=>ls[qClass(q).l]
const qCount=arr=>arr.filter(q=>studyQuiz.right[q]).length
const poolQ=(c='all',type=2)=>ids4.filter(q=>(c==='all'||itemOf(q).c===+c)&&(+type===2||itemOf(q).t===+type))
const missed4=(c='all')=>poolQ(c).filter(q=>studyQuiz.miss[q])
const wrong=()=>missed4().concat(Object.keys(S.wrong).map(Number).filter(n=>n>=0&&n<96))
function chooseItems(arr,amount){
let blocks=new Map
for(let id of shuffle(arr)){
let o=qClass(id)
let key=[o.c,o.t,o.g].join('/'),k=blocks.get(key)||[]
k.push(id);blocks.set(key,k)
}
let layers=[]
for(let vals of blocks.values()){
vals.sort((a,b)=>(studyQuiz.seen[a]||0)-(studyQuiz.seen[b]||0))
vals.forEach((q,i)=>{if(!layers[i])layers[i]=[];layers[i].push(q)})
}
return layers.flatMap(shuffle).sort((a,b)=>(studyQuiz.seen[a]||0)-(studyQuiz.seen[b]||0)).slice(0,amount)
}
function lessonPick(l,t){
let a=ids4.filter(id=>itemOf(id).l===l&&itemOf(id).t===t)
return chooseItems(a,1)[0]
}
function mark(q,ok){
let key=q
if(itemOf(q)){
let {l,t}=itemOf(q)
key=2*l+t
studyQuiz.seen[q]=(studyQuiz.seen[q]||0)+1
if(ok){studyQuiz.right[q]=1;delete studyQuiz.miss[q]}
else studyQuiz.miss[q]=1
saveQuiz()
}
if(ok){S.correct[key]=1;if(q<96)delete S.wrong[q]}
else if(q<96)S.wrong[q]=1
save(true)
}
function exam(c){
let a=c??'all',all=poolQ(a),size=studyQuiz.size,idle=all.filter(q=>!studyQuiz.seen[q]).length,bad=missed4(a).length
let sessions=Object.values(studyQuiz.open).filter(w=>w&&!w.ended).sort((x,y)=>y.saved-x.saved)
let old=Object.keys(S.wrong).map(Number).filter(x=>x>=0&&x<96&&(a==='all'||ls[x>>1].c===a))

return `${title('Luyện thi','600 câu trắc nghiệm theo slide và giáo trình. Luyện từng phần rồi chuyển sang tự luận khi bạn đã sẵn sàng.')}
<div class="tabs paperTabs">${link(ic('clipboard-check',18)+'Trắc nghiệm','exam'+(a==='all'?'':'/'+a),'on')}${link(ic('pencil-line',18)+'Thi tự luận',a==='all'?'written':'written/c/'+a,'')}</div>
<div class="tabs chips quizChips">${join(['Tất cả',...chapters],(s,i)=>link(s,i?'exam/'+(i-1):'exam',a===(i?i-1:'all')?'on':''))}</div>
${sessions.length?`<section class="savedQuiz">${join(sessions,w=>`<div class="row spread"><div><strong>${w.name}</strong><small>${w.given.filter(Boolean).length}/${w.q.length} câu đã trả lời${w.mock?(w.end<=Date.now()?' · Đã hết giờ':' · Đồng hồ vẫn chạy'):''}</small></div><div class="row">${btn(w.mock&&w.end<=Date.now()?'Xem điểm':'Tiếp tục','pickQuiz/'+w.key,'btn light')}${btn(ic('x',16),'removeQuiz/'+w.key,'square','Bỏ lượt này')}</div></div>`)}</section>`:''}
<div class="twocol quizMain"><section><div class="row spread choiceTop"><h2>${chapters[a]||'Cả 6 chương'}</h2><strong>${idle}/${all.length} câu chưa làm</strong></div>
<div class="quizSizes row"><b>Số câu mỗi lượt</b><div class="row">${join([10,20,30,50,'all'],n=>`<button class="${n===size?'current':''}" aria-pressed="${n===size}" data-a="sizeQuiz/${n}/${a}">${n==='all'?'Cả phần':n}</button>`)}</div></div>
<div class="practiceGrid">${join([0,1],t=>{
let pool=poolQ(a,t),n=qCount(pool),length=pool.length,miss=pool.filter(i=>studyQuiz.miss[i]).length
return `<div class="panel practiceCard level${t}"><div class="row spread"><span>${ic(t?'calculator':'book-open',25)}</span><strong>${length} câu</strong></div><h2>${typesQ[t]}</h2><p>${t?'Bài tập mức trung bình. Chọn công thức, thay số và kiểm tra đơn vị.':'Nhận biết linh kiện, giải thích nguyên lý và đọc đặc tuyến.'}</p>
<div class="row spread cardInfo"><b>Đã đúng ${n}/${length}</b><span>${miss} cần ôn</span></div>${bar(n*100/length)}
${btn(ic('play',17)+'Luyện '+(size==='all'?length:size)+' câu','start/'+a+'/'+t,'btn full','Luyện '+typesQ[t].toLowerCase()+' · '+(size==='all'?length:size)+' câu')}</div>`})}</div>
<div class="row spread panel mixRow"><div><h3>${ic('layers-3',20)} Luyện kết hợp</h3><p>Chia đều lý thuyết và vận dụng.</p></div>${btn('Trộn '+(size==='all'?all.length:size)+' câu','start/'+a+'/2','btn light')}</div>
<p class="row quizHelp">${ic('lightbulb',19)} Ưu tiên câu chưa gặp. Mỗi lần trả lời đều có giải thích và nguồn đối chiếu.</p>
${old.length?`<details class="panel"><summary>${old.length} câu cần ôn từ phiên bản trước</summary>${join(old,q=>`<details data-topic="${qLesson(q).c}"><summary>${esc(Q(q)[0])}</summary><p>${esc(Q(q)[1])}</p>${steps(Q(q)[5])}${ref(qLesson(q))}${btn('Đã ôn lại','oldClear/'+q+'/'+a,'text')}</details>`)}</details>`:''}
</section>
<aside><div class="panel tint"><h3 class="row">${ic('timer',23)} Thi thử tổng hợp</h3><p>12 câu · 20 phút · Thang điểm 10</p><p>Mỗi chương có 1 câu lý thuyết và 1 bài vận dụng. Xem lời giải sau khi nộp.</p>${btn(studyQuiz.open.mock?'Mở bài đang thi':'Bắt đầu thi thử','start/mock','btn full')}</div>
<div class="panel warm"><h3 class="row">${ic('rotate-ccw',21)} Ôn câu sai${bad?' · '+bad:''}</h3><p>${bad?'Làm đúng để đưa câu ra khỏi danh sách ôn của phần đã chọn.':'Chưa có câu sai trong phần đã chọn.'}</p>${bad?btn('Ôn '+bad+' câu','start/wrong/'+a,'btn dark full'):''}</div>
<div class="panel"><h3>Bài tập nâng cao</h3><p>Vẽ sơ đồ, trình bày cách giải và đối chiếu từng bước ở phần tự luận.</p>${link('Luyện tự luận',a==='all'?'written':'written/c/'+a,'btn light full')}</div>
${S.history.length?`<div class="panel"><h3>Lịch sử thi thử</h3>${join(S.history.slice(-6).reverse(),h=>`<p class="row spread">${h.date}<b>${h.score}/10</b></p>`)}</div>`:''}
</aside></div>`
}
let run=null,clock=null
function rememberQ(){
if(!run||run.ended)return
run.saved=Date.now()
studyQuiz.open[run.key]=run;studyQuiz.lastKey=run.key;saveQuiz()
}
function chooseSize(n,a){
studyQuiz.size=n==='all'?'all':+n;saveQuiz()
$('main').innerHTML=exam(a==='all'?undefined:+a)
}
function openQuiz(key){
let w=studyQuiz.open[key]
if(!w)return
run=w;rememberQ();go('run')
}
function start(a,b=2){
let mock=a==='mock',isWrong=a==='wrong',size=studyQuiz.size
let c=mock?'all':isWrong?b:a,t=+b
let key=mock?'mock':isWrong?'wrong-'+c:'drill-'+c+'-'+t+'-'+size
if(studyQuiz.open[key])return openQuiz(key)
let q
if(mock)q=shuffle(chapters.flatMap((_,i)=>[0,1].map(j=>chooseItems(poolQ(i,j),1)[0])))
else if(isWrong)q=shuffle(missed4(c))
else if(t===2)q=shuffle([0,1].flatMap(j=>chooseItems(poolQ(c,j),size==='all'?600:size/2)))
else q=chooseItems(poolQ(c,t),size==='all'?600:size)
if(!q.length){toast('Chưa có câu cần ôn trong phần này.');return}
run={key,q,i:0,c,mock,name:mock?'Thi thử tổng hợp':(chapters[c]||'6 chương')+' · '+(isWrong?'Ôn câu sai':typesQ[t]),end:Date.now()+1200000,given:[],order:q.map(()=>shuffle([1,2,3,4]))}
rememberQ()
go('run')
}

function quizLink(c){return c==='all'?'exam':'exam/'+c}
function timeText(sec){return `${pad(Math.floor(sec/60))}:${pad(sec%60)}`}
function running(){
let {q,i,mock,order,given,c}=run,attempted=given.filter(Boolean).length,n=q[i],z=qClass(n)
return `<div class="narrow"><div class="row spread">${crumb(quizLink(c),'Luyện thi')}<small>${mock?'Có thể đổi đáp án':'Tiến độ tự lưu'}</small></div><div class="row spread"><h2>${mock?'Thi thử':'Luyện tập'} · ${i+1}/${q.length}</h2>${mock?`<b id="time">${timeText(Math.max(0,Math.ceil((run.end-Date.now())/1000)))}</b>`:`<b class="quizScore">Đúng ${given.filter(n=>n===1).length}/${attempted}</b>`}</div><div id="quizBar">${bar(attempted*100/q.length)}</div>
<div class="panel" id="qa" data-topic="${z.c}">${mock?`${small(chapters[z.c]+' · '+typesQ[z.t])}<h3 class="q">${esc(Q(n)[0])}</h3><div class="answers">${join(order[i],(x,j)=>btn(`<b>${'ABCD'[j]}</b><span>${esc(Q(n)[x])}</span>`,'choose/'+x,'answer '+(given[i]===x?'selected':'')))}</div>
<div class="row spread actions">${i?btn('Câu trước','jump/'+(i-1),'btn light'):'<span></span>'}${i===q.length-1?btn('Nộp bài','submit'):btn('Câu tiếp theo','jump/'+(i+1))}</div>`:question(q[i],'practice',given[i],order[i])}</div>
${mock?`<div class="jump">${join(q,(_,k)=>btn(k+1,'jump/'+k,'square '+(k===i?'active':given[k]?'green':'')))}</div><div class="row spread"><small>Đã trả lời ${attempted} / ${q.length}</small>${btn('Nộp bài','submit','text')}</div>`:`<div class="row spread quizBack">${i?btn('Câu trước','jump/'+(i-1),'text'):''}${link('Lưu và học tiếp sau',quizLink(c),'text')}</div>`}</div>`
}
function finish(){
if(!run||run.ended)return
clearInterval(clock);popup.close();run.ended=true
let total=run.q.length,score=run.given.filter(n=>n===1).length
delete studyQuiz.open[run.key]
if(studyQuiz.lastKey===run.key)studyQuiz.lastKey=null
saveQuiz()
if(run.mock){
run.q.forEach((v,k)=>mark(v,run.given[k]===1))
S.history.push({date:new Date().toLocaleDateString('vi-VN'),score:num(10*score/total,1)});save(true)}
render()
}
function result(){
let {q,given,mock,c}=run,score=given.filter(n=>n===1).length
let miss=q.filter((n,i)=>given[i]!==1).length
return `<div class="narrow"><section class="panel tint"><h2>${mock?'Điểm thi thử '+num(10*score/q.length,1)+'/10':'Kết quả luyện tập'}</h2><p>Bạn trả lời đúng ${score}/${q.length} câu. ${miss?'Các câu sai hoặc bỏ trống đã được lưu để ôn lại.':'Bạn đã làm đúng toàn bộ lượt này!'}</p><div class="row actions">${miss?btn('Làm lại '+miss+' câu sai','redoMiss'):''}${link('Luyện thi',quizLink(c),'btn light')}</div></section><h2>Xem lại từng câu</h2>${join(q,(v,i)=>`<details class="panel" data-topic="${qLesson(v).c}"><summary>${ic(given[i]===1?'circle-check':'circle-x')} ${i+1}. ${esc(Q(v)[0])}</summary><p>Bạn chọn <b>${esc(Q(v)[given[i]]||'Bỏ trống')}</b></p><p>Đáp án đúng <b>${esc(Q(v)[1])}</b></p>${steps(Q(v)[5])}${ref(qLesson(v))}${link('Học lại bài này','lesson/'+qLesson(v).id+'/0','text')}</details>`)}</div>`
}
function redoMiss(){
let q=run.q.filter((v,i)=>run.given[i]!==1)
if(!q.length)return
let c=run.c
run={key:'retry-'+Date.now(),c,name:(chapters[c]||'6 chương')+' · Làm lại câu sai',q:shuffle(q),given:[],mock:false,i:0,order:q.map(()=>shuffle([1,2,3,4]))}
rememberQ();render()
}
