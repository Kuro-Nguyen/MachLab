const assert=require('assert'),fs=require('fs'),d=process.env.WEB_ROOT||'dist/'
const dom={close(){},querySelector(){return null}}
const document={querySelector(s){return ['.lab','.bench'].includes(s)?null:dom},addEventListener(){}},window={addEventListener(){},scrollTo(){}},location={hash:''},localStorage={getItem(){},setItem(){}}
let code=['icons','course','labs','papers','paper-bank','diagrams','circuits','written','walk','tutor','quiz-bank','quiz','account','app'].map(name=>fs.readFileSync(d+name+'.js','utf8')).join('\n')
function suite(){
const good=html=>assert(!html.match(/(undefined|NaN|Infinity)/),html.match(/.{0,40}(undefined|NaN|Infinity).{0,40}/)?.[0])


assert.equal(new Set(bank.map(x=>x.a[0])).size,600)
for(let id of ids4){
let o=itemOf(id);assert.equal(qLesson(id).c,o.c);assert(o.a.length===6&&new Set(o.a.slice(1,5)).size===4)
assert(!o.a.join(' ').includes('#'));good(question(id,'lesson'));good(question(id,'lesson',2));good(question(id,'lesson',1))
}
for(let c of ['all',0,1,2,3,4,5]){
for(let t of [0,1,2]){
let source=poolQ(c,t)
assert.equal(source.length,(c==='all'?6:1)*(t===2?100:50))
for(let size of [10,20,30,50,'all']){
studyQuiz.size=size
start(String(c),String(t))
assert.equal(run.q.length,size==='all'?source.length:size)
assert.equal(new Set(run.q).size,run.q.length)
assert(run.q.every(q=>source.includes(q)))
if(t===2)assert.equal(run.q.filter(q=>itemOf(q).t).length,run.q.length/2)
good(running())
delete studyQuiz.open[run.key]
}
}}
studyQuiz.size=10
start('0','1');let original=run.q.slice()
assert.equal(new Set(original.map(q=>itemOf(q).g)).size,10)
original.forEach(q=>mark(q,true))
run.i=3;run.given[3]=2;rememberQ()
let key=run.key;run=null;openQuiz(key)
assert(run.i===3&&run.given[3]===2&&String(run.q)===String(original))
delete studyQuiz.open[key];start('0','1')
assert(!run.q.some(q=>original.includes(q)))
mark(run.q[0],false);assert.equal(missed4(0).length,1);assert.equal(missed4(3).length,0)
start('wrong',0);assert.equal(run.q.length,1);mark(run.q[0],true);assert.equal(missed4().length,0)
studyQuiz.open={};studyQuiz.lastKey=null
for(let a=0;a<48;a++)for(let t=0;t<2;t++){let q=lessonPick(a,t);assert(itemOf(q).l===a&&itemOf(q).t===t)}
console.log('PASS: all 600 unique MCQs, 12 sections, quiz sizes, mixed balance, unseen priority, resume and selective retry')

assert(teachRows.length===48)
let cases=0
for(let id=0;id<=12;id++){
good(flowPage(id));assert(!flowPage(id).includes('Electron'))
for(let form=0;form<=(id===8?3:id===12?2:id===2?1:0);form++){
let [,unit,min,max,delta]=ctl[id]
for(let v=min;v<=max+1e-6;v+=delta){
let b=board(id,true,v,form),L=voltageTrip({id,v,form},b);cases++
assert(L.length>=2);good(JSON.stringify(L));for(let p of L)for(let t of p.tracks)assert(t.d&&t.start!==undefined&&t.end!==undefined)
for(let k=0;k<b.branches.length;k++)good(branchNote(id,form,b.branches,k))
if(id===12){
let {i,x,y,ib,ic}=splitNet(v,form);assert(Math.abs(ib+ic-i)<1e-6&&Math.abs(x-i-y)<1e-6);assert(v>.700001||i<1e-6)
}
}}}
console.log('PASS voltage paths:',cases)
console.time('train')
modelCE=trainCE();console.timeEnd('train')
let qs=['vùng nghèo là gì','tại sao vùng nghèo rộng ra khi phân cực ngược','Vì sao sụt 0,7 V qua điốt?','diode 12V R=1kΩ','Tại sao mạch cầu mất 1,4V?','Diode Zener hoạt động như thế nào','Tai sao dong dien chia lam hai nhanh','Diem Q la gi','BJT dùng làm công tắc như thế nào','beta=100 ib=20µA','tại sao jfet dòng ig bằng không','tính id dùng shockley','Tụ nối tắt RE để làm gì','mạch khuếch đại không đảo','mass ao la gi','mạch vi phân','mạch tích phân','sallen-key','tụ lọc làm gì','fc RC R=1kΩ C=100nF','tại sao trừ 3dB','thoi tiet hom nay','địa chỉ nhà hàng ngon','tại sao dòng điện qua điện trở giảm','CE đảo pha vì sao','Vì sao cần R1 R2','vì sao mass ảo bằng 0','tai sao fet dieu khien bang dien ap','diode có tác dụng gì']
for(let q of qs){let a=tutorReply(q);good(JSON.stringify(a))}
for(let id=0;id<48;id++){
let a=tutorReply('Giải thích bài này',id);assert(a.id===id);good(a.text)
let quiz=tutorReply('Kiểm tra nhanh',null,id);assert(quiz.quiz);assert(tutorReply('abcd'[quiz.quiz.order.indexOf(1)],null,id,quiz.quiz).text.startsWith('Đúng'))
}
for(let id=0;id<=12;id++){bench={id,v:ctl[id][5],form:0,step:0};for(let q of ['Dòng từng nhánh','Điện thế các nút','Giải thích bước này'])good(tutorReply(q).text)}
bench=null

assert(ls.length===48&&qIds.length===96&&labs.length===25)
for(let l of ls){
for(let t=0;t<=2;t++)good(lesson(l,t))
if(fs.existsSync(d+'slides/'))assert(fs.existsSync(d+'slides/'+l.id+'.jpg'))
for(let q of [l.id*2,l.id*2+1]){
good(question(q,'lesson',1));good(question(q,'lesson',2))
mark(q,false);assert(wrong().includes(q));mark(q,true);assert(!wrong().includes(q))
}
S.read[l.id]=true;assert(done(l))
}
assert(count(ls)===48);good(home());good(notes());good(plan());assert(plan().match(/class="lessonRow/g).length===30)
for(let i=0;i<6;i++){good(chapter(i));good(exam(i));good(game(i));good(game(i,true))}
let targets=[[-1],[4.7,1],[11.4,1],[1000,1000],[30,400],[50,100],[190,0],[1,75],[1,1000],[-2,8],[5,2],[2,4],[2,3],[4,.4],[160,1],[160,1],[15.9,10],[1000,1000],[1000,1000],[1000,2],[1000,5],[2,4],[10,4],[4,-1],[10,1]]
for(let [i,l] of labs.entries()){
good(labPage(l[0],i))
for(let idx of [2,3,5])good(l[4](...l[3].map(x=>x[idx])).join(''))
let args=targets[i]
l[3].forEach((x,j)=>{let n=(args[j]-x[2])/x[4];assert(n>=0&&args[j]<=x[3]&&Math.abs(n-Math.round(n))<1e-5,l[1])})
let result=l[4](...args);assert(l[6]?l[6](...args):result[2],i+' '+l[1]+' '+result[1])
}
start('mock');assert(run.q.length===12);for(let i=0;i<6;i++)assert(run.q.filter(q=>itemOf(q).c===i).length===2)
run.given=Array(12).fill(1);good(running());good(result());finish();assert(S.history[0].score==='10')

assert(paperIds.length===60)
assert(new Set(paperIds.map(q=>papers[q][0])).size===60)
for(let c=0;c<6;c++){
 let a=chapterPapers(c)
 assert.equal(a.length,10)
 assert.deepEqual(a.map(paperNumber),[1,2,3,4,5,6,7,8,9,10])
 for(let lv of ['Vận dụng','Vận dụng cao'])assert.equal(a.filter(i=>paperLevel(i)===lv).length,5)
}
for(let q of paperIds){
let p=papers[q]
assert(p[5].length===3&&p[6].length>=4&&p[7].length===4)
good(writtenIndex(paperChapter(q)));good(introPaper(q));good(showQuestion(q))
assert(showQuestion(q).includes('Floyd')&&showQuestion(q).includes('<svg viewBox='))
assert.equal(ls[p[8]].c,paperChapter(q))
if(q<12){good(flowPage(q))
for(let j=0;j<=(q===8?3:q===2?1:0);j++)for(let t=ctl[q][2];t<=ctl[q][3];t+=ctl[q][4]){
let b=board(q,true,t,j);good(JSON.stringify(b))
let a=b.branches.map(x=>x[1]);assert(a.every(Number.isFinite))
let near=(x,y)=>assert(Math.abs(x-y)<1e-6)
if(q===0){near(a[0]+a[1],a[4]);near(a[2]+a[3],a[4])}
if(q===1)near(a[0],a[1]+a[2])
if(q===2||q===3)near(a[0]+a[1],a[2])
if([4,5,7].includes(q)){near(a[0],a[1]+a[2]);near(a[3]+a[2],a[4])}
if(q===10){near(a[0],a[1]+a[2]);near(a[1],a[3]);near(a[4],a[5])}
if(q===11){near(a[0],a[1]+a[2]+a[3]);near(a[3],a[4]);near(a[2],2*Math.PI*736.134628*.00001*((180/136*Math.sin(t*pi/180))/(2*pi*736.134628*.0018)+(180/136)*Math.cos(t*pi/180)))}
}}
startW(q,true)
let w=W[q],a=w.data[q]
good(writePage(String(q),0));assert(grade(w)==='0')
a.nums=p[5].map(x=>x[2].toFixed(4).replace('.',','));assert(grade(w)==='6')
a.check.fill(true);markW(w);assert(grade(w)==='10')
good(writePage(String(q),0));good(solution(q,a))
}
for(let k=0;k<100;k++){startW(12,false);assert.deepEqual(W[12].ids.map(paperChapter),[0,1,2,3,4,5])};assert(W[12].ids.length===6);W[12].deadline=Date.now()-100;good(writePage('12'));assert(W[12].done)
console.log('PASS: 60 written papers and reviews, 180 numeric and 240 rubric points, 6-chapter paper, timeout & KCL')

console.log('PASS: 48 lessons and 144 lesson views, lesson progress and retries, 30 days, 6 games, 25 lab ranges and goals, mock test 10/10')
}
eval(code+';\n('+suite.toString()+')()')
