const $=s=>document.querySelector(s),join=(a,f)=>a.map(f).join(''),pad=n=>String(n).padStart(2,'0'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
const ic=(i,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" class="ico ico-${i}">${icons[i]}</svg>`
const btn=(t,a,c='btn',title='')=>`<button type="button" class="${c}" data-a="${a}" ${title?`title="${title}" aria-label="${title}"`:''}>${t}</button>`,link=(t,r,c='btn',title='')=>`<a href="#${r}" class="${c}" ${title?`aria-label="${title}"`:''}>${t}</a>`
const chapters=['Diode','Transistor','BJT','FET','OpAmp','Mạch lọc'],summary=['Từ chuyển tiếp P–N đến mạch nguồn một chiều.','Cấu tạo, đặc tuyến và cách transistor đóng ngắt.','Phân cực và phân tích các tầng khuếch đại BJT.','Điều khiển dòng điện bằng điện trường trong JFET và MOSFET.','Từ hai đầu vào vi sai đến các mạch tính toán và dao động.','Đáp ứng tần số, mạch RC và bộ lọc tích cực.']
const ls=course.flatMap((arr,c)=>arr.map((data,k)=>({data,c,k}))).map((l,id)=>({...l,id})),qIds=ls.flatMap(l=>[l.id*2,l.id*2+1]),Q=q=>itemOf(q)?.a||ls[q>>1].data[7+q%2],group=c=>ls.filter(l=>l.c===c)
const nav=[['home','book-open','Học tập'],['plan','calendar-days','Lộ trình'],['lab','flask-conical','Phòng lab'],['exam','clipboard-check','Luyện thi'],['notes','notebook-text','Sổ tay']]
const img=c=>`<span class="part part${c}" style="--x:${c%3*50}%;--y:${c>=3?100:0}%"></span>`
const now=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
let S={read:{},correct:{},wrong:{},stars:{},note:{},days:{},games:{},history:[],mode:'grid',last:0,labwins:{}},noStore=false
try{Object.assign(S,JSON.parse(localStorage.getItem('machlab-1')||'{}'))}catch{noStore=true}
function save(activity=false){if(activity)S.days[now()]=true;try{saveLocal('machlab-1',S)}catch{noStore=true}}
const done=l=>S.read[l.id]&&S.correct[2*l.id]&&S.correct[2*l.id+1],count=arr=>arr.filter(done).length,percent=arr=>Math.round(count(arr)/arr.length*100),bar=n=>`<div class="track" role="progressbar" aria-label="Tiến độ" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100"><i style="width:${n}%"></i></div>`
const next=()=>!done(ls[S.last])?ls[S.last]:ls.find(l=>!done(l)),resume=l=>`lesson/${l.id}/${!S.read[l.id]?0:!S.correct[l.id*2]?1:!S.correct[l.id*2+1]?2:0}`
function streak(){let a=0,b=S.days[now()]?0:-1;while(S.days[now(b-a)])a++;return a}
let to
function toast(s){$('#toast').textContent=s;$('#toast').className='show';clearTimeout(to);to=setTimeout(()=>$('#toast').className='',2900)}
const slides=[[2,10],[2,12],[2,23],[2,30],[2,31],[2,36],[2,39],[2,49],[3,8],[3,15],[3,18],[3,39],[3,28],[3,78],[3,59],[3,63],[3,66],[3,69],[4,4],[4,5],[4,6],[4,10],[5,4],[5,20],[5,26],[6,6],[6,3],[5,33],[5,36],[8,5],[8,25],[9,6],[9,9],[9,17],[10,5],[12,5],[12,9],[10,15],[10,16],[11,13],[11,19],[13,4],[13,6],[13,10],[14,6],[14,11],[14,19],[14,20]]
function studyFigure(id){
 const exact={2:14,3:15,4:0,5:16,6:17,7:1,9:21,11:23,12:25,13:26,14:22,15:24,16:27,17:28,18:35,19:33,20:34,21:36,23:37,24:41,25:44,26:42,27:40,28:43,29:45,31:47,32:46,33:52,34:9,35:49,36:48,37:50,38:51,42:53,44:57,45:55,46:56,47:59}
 const q=exact[id]
 if(q===undefined)return '<div class="panel tint" data-topic="'+ls[id].c+'"><h3>'+esc(ls[id].data[0])+'</h3><div class="formula">'+esc(ls[id].data[4])+'</div></div>'
 return '<div class="darkboard">'+(q<12?board(q).drawing:examDiagram(papers[q]))+'<small>'+esc(papers[q][0])+'</small></div>'
}
function slideCard(id){
 const [b,p]=slides[id]
 return '<figure>'+studyFigure(id)+'<figcaption class="row spread"><span>Đối chiếu buổi '+pad(b)+' · Trang '+p+'</span>'+btn(ic('search',16)+'Phóng to','slide/'+id,'text')+'</figcaption></figure>'
}
function basic(){modal('Đọc mạch từ đầu',`<p>Gặp sơ đồ lạ, bạn chỉ cần tìm nguồn, đường đi của dòng và chỗ cần đo. Thử với mạch diode nối tiếp điện trở dưới đây.</p><div class="scope">${diode(5,1)[0]}</div>
<h3>1. Chọn mốc để đo điện áp</h3><p>Chọn cực âm của nguồn làm mốc 0 V. Cực dương nguồn 5 V cao hơn mốc 5 V. Dây nối lý tưởng có cùng điện thế dọc theo dây. VAB luôn là điện thế tại A trừ điện thế tại B.</p>
<h3>2. Lần theo vòng kín</h3><p>Đi theo chiều dòng quy ước từ cực dương, qua điện trở hình răng cưa, đến A của diode rồi qua K về cực âm. Nếu vòng bị hở, không có dòng liên tục. Trong một nhánh nối tiếp, dòng qua mọi linh kiện bằng nhau.</p>
<h3>3. Chia điện áp cho từng phần</h3><p>Giả sử diode silicon đang dẫn và giữ 0,7 V. Điện trở nhận phần còn lại là 5 − 0,7 = 4,3 V. Dùng I = U/R cho chính điện trở này. Với R = 1 kΩ, dòng là 4,3 mA.</p>
<div class="formula">1 kΩ = 1 000 Ω<br>1 mA = 0,001 A = 1 000 µA<br>1 µF = 1 000 nF = 10⁻⁶ F<br>1 kHz = 1 000 Hz</div>
<h3>4. Nhận ra chỗ chia nhánh</h3><p>Tại một nút, tổng dòng vào bằng tổng dòng ra. Nếu 10 mA chia làm hai nhánh và một nhánh có 3 mA thì nhánh kia có 7 mA.</p><p>Hai điện trở nối tiếp cộng trực tiếp. Nếu hai đầu của chúng cùng nối vào hai nút giống nhau, đó là mắc song song. Điện trở tương đương R₁ ∥ R₂ = R₁R₂/(R₁ + R₂). Hai điện trở 2 kΩ song song cho 1 kΩ.</p>
<small>Áp dụng trong Buổi 02, tr. 16–25, 47–49 và Buổi 03, tr. 66–68.</small><br>${btn('Đã hiểu','close')}`)}
const popup=$('#popup')
function modal(title,body){if(!body.includes("bigSlide"))popup.className="";popup.innerHTML=`<div class="row spread"><h2>${title}</h2>${btn(ic('x'),'close','square','Đóng')}</div>${body}`;if(!popup.open)popup.showModal();popup.scrollTop=0}
const fired=()=>`<svg width="22" height="26" viewBox="0 0 24 28" aria-hidden="true"><path fill="#ff782c" d="M8 1C14 4 16 7 16 12Q19 11 19 7C28 19 20 27 12 27S-2 20 4 10Q5 14 8 13Q11 8 8 1Z"/><path fill="#ffcd40" d="M13 13C15 18 19 19 16 24Q12 29 8 24Q5 20 10 16L10 20Q13 17 13 13Z"/></svg>`
function head(active){
$('header').innerHTML=`<div class="wrap nav">${link('<img width="40" height="40" src="logo.svg" alt=""><b>Mạch<span>Lab</span></b>','home','brand')}<nav>${join(nav,([r,i,t])=>link(ic(i,19)+t,r,active===r?'active':''))}</nav><div class="row tools">${btn(ic("messages-square",19)+"<span>Hỏi AI</span>","tutor","askBtn","Hỏi AI về bài học")}${btn(ic('search',22),'find','square','Tìm bài học (Ctrl + K)')}${btn(fired()+streak(),'profile','streak','Chuỗi ngày học')}${btn(accountBadge(),'auth/open','account','Tài khoản và tiến độ')}</div></div>`
$('footer').innerHTML=`<div class="wrap row spread"><span>CE124 · Các thiết bị và mạch điện tử</span>${btn(ic('library',17)+'Nguồn học liệu','sources','text')}</div>${noStore?'<p>Trình duyệt đang chặn lưu tiến độ.</p>':''}`
}
function traces(n=0){return `<svg class="traces" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"><path d="M-5 134H48L78 104H122M0 121H40L70 91H99L126 64H148M82 156V143L106 119H155M266 -5V23L302 59H343L382 20H405M402 80H362L341 101H302M326 154V132L358 100H405M405 125H375L349 151M305 -5V11L325 31H343M412 65H376L407 34M118 0V12L144 38H165"/>${join([[122,104],[148,64],[155,119],[302,101],[343,31],[165,38],[99,91],[343,59]],([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5"/>`)}</g></svg>`}
function home(){
let l=next(),p=percent(ls),started=Object.keys(S.read).length||Object.keys(S.correct).length
return `<section class="hero"><div class="art">${traces()}<img src="robot.png" alt="Robot MạchLab vẫy tay trên bo mạch"></div>
<div class="copy"><div class="row eyebrow"><span>${ic('graduation-cap',19)} CE124</span><b>6 chương</b><i></i><b>48 bài học</b></div>
<h1>Các thiết bị và mạch điện tử</h1>
<div class="meter"><div class="row spread"><span>Tiến độ học tập</span><b>${count(ls)}/48 bài &nbsp;·&nbsp; ${p}%</b></div>${bar(p)}</div>
<div class="row actions">${link(ic('play',18)+(l?(started?'Tiếp tục học':'Bắt đầu học'):'Ôn tập tổng hợp'),l?resume(l):'exam','btn white')}${link(ic('calendar-days',19)+'Lộ trình 30 ngày','plan','btn glass')}</div></div></section>
<section class="sectionHead row spread"><h2>Các chương học</h2><div class="switch">${btn(ic('layout-grid'),'grid','square '+(S.mode==='grid'?'active':''),'Xem dạng lưới')}${btn(ic('list',22),'list','square '+(S.mode==='list'?'active':''),'Xem dạng danh sách')}</div></section>
<div class="chapters ${S.mode}">${join(chapters,(t,c)=>{let a=group(c);return link(`<div class="cover">${traces()}<span class="chaptertag">Chương ${pad(c+1)}</span>${img(c)}</div>
<div class="cardbody"><div class="row spread"><h3>${t}</h3>${percent(a)===100?ic('circle-check',23):''}</div>
<div class="meta row">${ic('book-open',17)}${a.length} bài học<i></i>${ic('pencil-line',16)}100 câu hỏi<i></i>${ic('gamepad-2',19)}Trò chơi</div>
<div class="row prog">${bar(percent(a))}<strong>${percent(a)}%</strong></div></div>`,'chapter/'+c,'chapter c'+c)})}</div>`
}
const crumb=(r,t)=>link(ic('chevron-left',17)+t,r,'text back'),title=(t,sub='')=>`<h1>${t}</h1>${sub?`<p class="subtitle">${sub}</p>`:''}`,small=(t)=>`<div class="label">${t}</div>`
function lessonRow(l){let x=l.id;return link(`<span class="num ${done(l)?'green':''}">${done(l)?ic('check'):pad(l.k+1)}</span><span class="grow"><strong>${l.data[0]}</strong><small>${chapters[l.c]} &nbsp;·&nbsp; ${[S.read[x],S.correct[x*2],S.correct[x*2+1]].filter(Boolean).length}/3 phần</small></span>${S.stars[x]?ic('bookmark-check'):''}${ic('chevron-right')}`,resume(l),'lessonRow')}
function chapter(c){
let a=group(c)
return `${crumb('home','Các chương học')}<section class="intro c${c}">${traces()}${img(c)}<div>${small(`Chương ${pad(c+1)} · ${a.length} bài học`)}${title(chapters[c],summary[c])}<div class="row prog">${bar(percent(a))}${count(a)}/${a.length} bài</div></div></section>
<div class="twocol"><section><h2>Danh sách bài học</h2><div class="panel flat">${join(a,lessonRow)}</div></section>
<aside>${paperLink(c)}${labCard(c)}${gameCard(c)}${link(ic('clipboard-check')+'Luyện tập chương này','exam/'+c,'btn light full')}</aside></div>`
}
function labCard(c){return `<div class="panel tint">${ic('flask-conical',28)}<h3>Phòng lab</h3><p>Thay thông số, quan sát kết quả và giải thử thách của chương.</p>${link('Mở mô phỏng','lab/'+c,'btn')}</div>`}
function gameCard(c){return `<div class="panel warm">${ic('gamepad-2',30)}<h3>Ghép cặp siêu tốc</h3><p>Nối khái niệm với ý nghĩa trong 60 giây.${S.games[c]?` Kỷ lục của bạn là ${S.games[c]} giây.`:''}</p>${btn('Chơi ngay','game/'+c,'btn dark')}</div>`}
const paras=s=>join(s.split('|'),x=>`<p>${esc(x)}</p>`),steps=s=>`<ol>${join(s.split('|'),x=>`<li>${esc(x)}</li>`)}</ol>`,ref=l=>`<div class="refs">${ic('library',17)} ${esc(l.data[1].replaceAll('|',' · '))}</div>`
function nextLesson(l){
let n=ls[l.id+1];return !done(l)?link('Hoàn thành phần còn thiếu',resume(l)):n&&n.c===l.c?link('Bài tiếp theo',resume(n)):link('Tổng kết chương','chapter/'+l.c)
}
function lesson(l,tab){
let {id,c,k,data:[t,s,h,e,f,w,trap]}=l;if(!applyingCloud){S.last=id;save()}
let tabbar=join(['Bài học','Lý thuyết','Vận dụng'],(s,i)=>link(([S.read[id],S.correct[id*2],S.correct[id*2+1]][i]?ic('circle-check',17):`<b>${i+1}</b>`)+s,`lesson/${id}/${i}`,tab===i?'on':''))
return `<div class="row spread">${crumb('chapter/'+c,chapters[c])}${btn(ic(S.stars[id]?'bookmark-check':'bookmark')+(S.stars[id]?'Đã lưu':'Lưu bài'),'star/'+id,'text star')}</div>
${id===0&&tab===0?`<div class="first">${btn(ic("lightbulb",18)+"Mới học? Xem cách đọc mạch trong 3 phút","basic","text")}</div>`:""}${small(`Chương ${pad(c+1)} · Bài ${pad(k+1)} / ${group(c).length}`)}${title(t)}
<div class="twocol lesson" data-topic="${c}"><section><div class="tabs">${tabbar}</div>
${tab===0?`<article class="panel"><h3 class="hook">${esc(h)}</h3>${paras(e)}<div class="formula">${esc(f)}</div>
${slideCard(id)}${labLink(flowsFor[id])}${labShell(labMap[id],true)}
<h3 class="row">${ic('pencil-line')}Ví dụ từng bước</h3>${steps(w)}
<div class="tip">${ic('lightbulb',24)}<div><b>Điểm dễ nhầm</b>${paras(trap)}</div></div>${ref(l)}
${btn('Kiểm tra lý thuyết','read/'+id,'btn full')}</article>`:`<div class="panel" id="qa" data-topic="${c}">${question(lessonPick(id,tab-1),'lesson')}</div>`}</section>
<aside><div class="panel tint"><h3>Đọc mạch từ đầu</h3><p>Chưa quen ký hiệu, cách đổi đơn vị hay tính dòng điện?</p>${btn("Xem hướng dẫn","basic","btn")}</div><div class="panel"><h3>${ic('notebook-pen')} Ghi chú của bạn</h3><textarea data-note="${id}" rows="4" placeholder="Ghi lại cách nhớ hoặc điều còn thắc mắc…">${esc(S.note[id])}</textarea><small>Ghi chú tự lưu theo hồ sơ hiện tại</small></div>
<div class="panel"><h3>Trong chương này</h3>${join(group(c),x=>link(`<span>${done(x)?ic('circle-check',16):pad(x.k+1)}</span>${x.data[0]}`,resume(x),'sideLink '+(x.id===id?'here':'')))}</div>${gameCard(c)}</aside></div>`
}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}

function question(q,mode,chosen,order=shuffle([1,2,3,4])){
let ans=Q(q),l=qLesson(q),show=chosen!=null,ok=chosen===1,z=qClass(q)
return `${small(`${chapters[l.c]} · ${z.t?'Vận dụng trung bình':'Lý thuyết'}`)}<h3 class="q">${esc(ans[0])}</h3><div class="answers">${join(order,(n,i)=>`<button class="answer ${show?(n===1?'yes':n===chosen?'no':''):''}" data-a="answer/${q}/${n}/${order.join('')}/${mode}" ${show?'disabled':''}><b>${'ABCD'[i]}</b><span class="grow">${esc(ans[n])}</span>${show&&n===1?ic('circle-check'):show&&n===chosen?ic('circle-x'):''}</button>`)}</div>
${show?`<section class="feedback ${ok?'good':''}"><h3>${ok?'Chính xác!':'Cùng xem lại nhé'}</h3><p>Đáp án đúng <b>${esc(ans[1])}</b></p>${steps(ans[5])}${ref(l)}</section>
<div class="row actions">${mode==='lesson'?(!ok?btn('Thử lại','retry/'+q):z.t?nextLesson(l):link('Làm bài vận dụng',`lesson/${l.id}/2`))+link('Luyện cả chương','exam/'+l.c,'btn light'):btn(run.i+1===run.q.length?'Xem kết quả':'Câu tiếp theo','advance')}${link('Xem bài học',`lesson/${l.id}/0`,'text')}</div>`:`<details><summary>${ic('lightbulb',18)} Gợi ý</summary>${esc(z.t?ans[5].split('|')[0]:l.data[0])}</details>`}`
}
function plan(){
let tasks=[]
chapters.forEach((t,c)=>{
let a=group(c)
for(let i=0;i<a.length;i+=2){
let x=a.slice(i,i+2)
tasks.push([t,x.map(l=>l.data[0]).join(' · '),x.every(done),resume(x.find(l=>!done(l))||x[0]),'book-open'])
}
if([0,1,2,4].includes(c))tasks.push(['Ôn tập '+t,'Ghép cặp trong 60 giây và luyện lại câu sai',S.games[c],'game/'+c,'gamepad-2'])
})
tasks.push(['Thi thử tổng hợp','12 câu trong 20 phút · Xem lời giải sau khi nộp',S.history.length,'exam','trophy'])
let n=tasks.findIndex(x=>!x[2])
return `${title('Lộ trình 30 ngày','Mỗi ngày học một hoặc hai bài. Hoàn thành lý thuyết và trả lời đúng cả hai phần trắc nghiệm để ghi nhận một bài.')}
<div class="panel row spread planbar"><div><h3>${n<0?'Đã hoàn thành lộ trình':'Hôm nay · Ngày '+pad(n+1)}</h3><p>${tasks.filter(x=>x[2]).length}/30 ngày hoàn thành · Có thể học bù bất cứ lúc nào.</p></div>${link(n<0?'Luyện thi':'Bắt đầu',n<0?'exam':tasks[n][3])}</div>
${join([0,7,14,21,28],(v,k)=>`<h3 class="week">${k===4?'Nước rút':'Tuần '+(k+1)}</h3><div class="panel flat">${join(tasks.slice(v,v+7),([t,b,d,r,i],j)=>link(`<span class="num ${d?'green':''}">${ic(d?'check':i)}</span><span class="grow"><strong>Ngày ${pad(v+j+1)} · ${t}</strong><small>${b}</small></span>${ic('chevron-right')}`,r,'lessonRow '+(n===v+j?'today':'')))}</div>`)}`
}
function notes(tab=0){
let selection=ls.filter(l=>!tab||(tab===1?S.stars[l.id]:S.note[l.id]?.trim()))
return `${title('Sổ tay','Tra công thức, xem lại bài đã lưu và những ghi chú bạn viết trong từng bài.')}<div class="tabs">${join(['Công thức','Đã lưu','Ghi chú'],(t,i)=>link(t,'notes/'+i,i===tab?'on':''))}</div>${searchBox()}<div id="items">${selection.length?join(selection,l=>`<section class="panel entry" data-topic="${l.c}" data-filter="${esc([l.data[0],tab===2?S.note[l.id]:l.data.slice(4,6).join(' '),chapters[l.c],l.data[1]].join(' '))}"><div class="row spread">${small(`${chapters[l.c]} · Bài ${pad(l.k+1)}`)}${link('Mở bài','lesson/'+l.id+'/0','text')}</div><h3>${l.data[0]}</h3>${tab===2?`<p class="note">${esc(S.note[l.id])}</p>`:`<div class="formula">${esc(l.data[4])}</div><details><summary>Ví dụ áp dụng</summary>${steps(l.data[5])}${ref(l)}</details>`}</section>`):'<p>Hãy mở một bài học để lưu bài hoặc viết ghi chú.</p>'}</div>`
}
function searchBox(){return `<label class="search">${ic('search')}<input type="search" aria-label="Tìm kiếm" placeholder="Tìm bài học, công thức…" id="search"></label><p hidden id="nothing">Không có kết quả phù hợp.</p>`}
function find(){modal('Tìm nhanh',searchBox()+`<div class="flat">${join(ls,l=>`<div data-filter="${esc(l.data.slice(0,5).join(' '))}">${lessonRow(l)}</div>`)}</div>`);popup.querySelector('input').focus()}
function profile(){modal('Tiến độ của bạn',`<p>${streak()} ngày liên tiếp · ${Object.keys(S.days).length} ngày đã học</p>${join(chapters,(t,c)=>`<p class="row spread"><b>${t}</b>${count(group(c))}/${group(c).length} bài</p>${bar(percent(group(c)))}`)}<p>Đã trả lời đúng ${qCount(ids4)}/600 câu trong kho mới ít nhất một lần. Còn ${missed4().length} câu cần ôn lại trong kho này.</p>${accountPanel()}<div class="row actions">${link('Xem lộ trình','plan')}${link('Ôn tập','exam','btn light')}</div>`)}
const pairs=[
[['Anode','Phía P'],['Cathode','Phía N'],['Chỉnh lưu cầu','Hai diode dẫn mỗi lượt'],['Zener','Ổn áp nghịch'],['Tụ lọc','Giảm độ gợn']],
[['Cực B','Cực nền'],['Cực E','Cực phát'],['Cực C','Cực thu'],['βDC','IC / IB'],['αDC','IC / IE']],
[['Thévenin','R1 ∥ R2 của cầu áp'],['Tụ nối tắt RE','Giảm hồi tiếp AC'],['CE','Đảo pha'],['CC','Bám điện áp'],['r′e','25 mV / IE']],
[['Cổng','Gate'],['Nguồn','Source'],['Máng','Drain'],['IDSS của JFET','ID bão hòa tại VGS = 0'],['E-MOSFET','Cần tạo kênh']],
[['Mạch đảo','−Rf / Ri'],['Không đảo','1 + Rf / Ri'],['Tích phân','Tụ ở nhánh hồi tiếp'],['Vi phân','Tụ ở đầu vào'],['Schmitt','Hai ngưỡng chuyển']],
[['Thông thấp','Giữ tần số thấp'],['Thông cao','Giữ tần số cao'],['Thông dải','Giữ một khoảng giữa'],['Triệt dải','Chặn một khoảng giữa'],['Bậc hai','40 dB mỗi decade ở xa tần số cắt']]
]
let match
function game(c,started=false){
let p=pairs[c]
if(!started)return `<div class="narrow">${crumb('chapter/'+c,chapters[c])}<div class="panel tint">${title('Ghép cặp siêu tốc','Chọn một thẻ bên trái và ý nghĩa tương ứng bên phải. Ghép đúng cả 5 cặp trong 60 giây.')}${btn('Bắt đầu chơi','begin/'+c)}</div></div>`
match={c,start:Date.now(),done:[],left:null}
return `<div class="narrow">${crumb('chapter/'+c,chapters[c])}<div class="row spread"><h2>Ghép cặp siêu tốc</h2><b id="time">01:00</b></div><p id="status" role="status">Chọn một thẻ ở cột trái để bắt đầu.</p><div class="pair">${join([0,1],j=>`<div>${join(shuffle(p),r=>btn(r[j],`match/${j}/${p.indexOf(r)}`,'tile'))}</div>`)}</div></div>`
}
function gameEnd(win){
clearInterval(clock)
let {c,start}=match,t=Math.max(1,Math.ceil((Date.now()-start)/1000))
if(win){S.games[c]=Math.min(t,S.games[c]||60);save(true);celebrate()}
$('main').innerHTML=`<div class="narrow panel tint">${title(win?'Ghép đúng cả 5 cặp!':'Hết giờ!',win?`Bạn hoàn thành trong ${t} giây.`:'Cùng xem lại các cặp trước khi thử lại.')}${join(pairs[c],p=>`<p><b>${p[0]}</b> · ${p[1]}</p>`)}<div class="row actions">${btn('Chơi lại','begin/'+c)}${link('Về chương học','chapter/'+c,'btn light')}</div></div>`
}
function pair(j,n,el){
let m=match
if(Date.now()-m.start>60000)return gameEnd(false)
if(!j){$('.tile.selected')?.classList.remove('selected');el.classList.add('selected');m.left=n;$('#status').textContent='Chọn ý nghĩa ở cột phải.'}
else if(m.left!=null){
if(n===m.left){
for(let b of [el,$('.tile.selected')]){b.className='tile yes';b.disabled=true}
m.left=null;m.done.push(n);$('#status').textContent=`Chính xác! Đã ghép ${m.done.length}/5 cặp.`
if(m.done.length===5)gameEnd(true)
}else{el.classList.add('no');setTimeout(()=>el.classList.remove('no'),500);$('#status').textContent='Chưa khớp. Hãy chọn thẻ khác.'}
}
}
function celebrate(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<40;i++){
let p=document.createElement('i');p.className='confetti';p.style.cssText=`left:${Math.random()*100}%;background:hsl(${i*38} 85% 64%);animation-delay:${Math.random()*.45}s`;document.body.append(p);setTimeout(()=>p.remove(),2200)}}

function go(r){if(location.hash==='#'+r)render();else location.hash=r}
function tick(end,cb){clearInterval(clock);function step(){let t=Math.ceil((end-Date.now())/1000);if(t<=0){clearInterval(clock);cb()}else if($('#time'))$('#time').textContent=timeText(t)}
clock=setInterval(step,300);step()}
function render(){
writing=false;pen=null;clearInterval(spin);clearInterval(ride);bench=null
clearInterval(clock);popup.close()
let [r,p,v]=location.hash.slice(1).split('/'),i=+p||0,j=+v||0
if(!['lesson','notes','flow','written'].includes(r)&&!chapters[i])i=0
let active=({written:'exam',flow:'lab',lesson:'home',chapter:'home',game:'lab',run:'exam'})[r]||r||'home'
if(r==='run'&&!run){run=studyQuiz.open[studyQuiz.lastKey]||null;if(!run)r='exam'}
head(active)
let content=r==='written'?writePage(p,j):r==='flow'?flowPage(ctl[+p]?+p:0):r==='chapter'?chapter(i):r==='lesson'?lesson(ls[i]||ls[0],[1,2].includes(j)?j:0):r==='notes'?notes(i):r==='plan'?plan():r==='exam'?exam(p==null?undefined:i):r==='run'?(run.ended?result():running()):r==='game'?game(i):r==='lab'?labPage(i,j):home()
$('main').innerHTML=content
document.title=(r==='lesson'&&ls[i]?ls[i].data[0]:nav.find(n=>n[0]===active)?.[2]||'CE124')+' · MạchLab'
if($('.lab'))updateLab()
if($('.bench'))initBoard()
activateW()
if(typeof syncTutor==="function")syncTutor()
if(r==='run'&&run.mock&&!run.ended)tick(run.end,finish)
window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
let el=e.target.closest('button,a')
if(!el){if(e.target===popup){let r=popup.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)popup.close()}return}
if(el.tagName==='A'){popup.close();if(el.hash===location.hash){e.preventDefault();render()}return}
let [a,b,d,o,mode]=(el.dataset.a||'').split('/'),n=+b,j=+d
benchAction(a,n);writtenAction(a,b)
switch(a){
case 'slide':popup.className='wide';modal(esc(ls[n].data[0]),'<div class="bigSlide">'+studyFigure(n)+'</div>');break
case 'tutor':askTutor();break
case 'explain':askTutor('Giải thích bước này');break
case 'basic':basic();break
case 'close':popup.close();break
case 'sources':modal('Nguồn học liệu',`<p>Khóa học CE124 dựa trên các bài giảng của Trịnh Lê Huy và <b>Electronic Devices</b>, Thomas L. Floyd, ấn bản 7.</p><p>Số chương trên web theo thứ tự ôn tập. Số trang là vị trí trong từng PDF. Ký hiệu § chỉ mục trong giáo trình.</p>${join(chapters,(t,c)=>`<p><b>${t}</b> · Buổi ${['02','03','03–04','05–06','08–12','13–14'][c]} · Floyd chương ${['1–3','4–6','4–6','7–8','12, 13, 16','10, 15'][c]}</p>`)}<p>Ví dụ và câu luyện được biên soạn theo các dạng bài trong tài liệu. Mô phỏng dùng mô hình gần đúng với giả thiết ghi trong từng bài. Lịch 30 ngày và đề thi thử dùng để tự luyện.</p>`);break
case 'find':find();break
case 'auth':accountAction(b);break
case 'profile':profile();break
case 'grid':case 'list':S.mode=a;save();{let y=scrollY;render();scrollTo(0,y)}break
case 'read':S.read[n]=1;save(true);head('home');go('lesson/'+n+'/1');break
case 'star':S.stars[n]=!S.stars[n];save();el.innerHTML=ic(S.stars[n]?'bookmark-check':'bookmark')+(S.stars[n]?'Đã lưu':'Lưu bài');toast(S.stars[n]?'Đã lưu vào Sổ tay':'Đã bỏ lưu');break
case 'answer':if(mode!=='lesson'){if(!run||run.ended||run.given[run.i])break;run.given[run.i]=j;rememberQ();$('.quizScore').textContent='Đúng '+run.given.filter(x=>x===1).length+'/'+run.given.filter(Boolean).length;$('#quizBar').innerHTML=bar(run.given.filter(Boolean).length*100/run.q.length)}mark(n,j===1);$('#qa').innerHTML=question(n,mode,j,[...o].map(Number));head(mode==='lesson'?'home':'exam');if(j===1&&mode==='lesson'&&done(qLesson(n)))celebrate();$('.feedback').scrollIntoView({block:'nearest',behavior:'smooth'});break
case 'retry':$('#qa').innerHTML=question(n,'lesson');break
case 'start':start(b,d);break
case 'sizeQuiz':chooseSize(b,d);break
case 'pickQuiz':openQuiz(b);break
case 'oldClear':delete S.wrong[n];save(true);$('main').innerHTML=exam(d==='all'?undefined:j);break
case 'redoMiss':redoMiss();break
case 'removeQuiz':modal('Bỏ lượt đang làm?',`<p>Chỉ lượt này sẽ kết thúc. Tiến độ từng câu đã chấm vẫn được giữ.</p><div class="row actions">${btn('Bỏ lượt','dropQuiz/'+b)}${btn('Giữ lại','close','btn light')}</div>`);break
case 'dropQuiz':delete studyQuiz.open[b];if(run?.key===b)run=null;if(studyQuiz.lastKey===b)studyQuiz.lastKey=null;saveQuiz();render();break
case 'choose':if(run.end<=Date.now()){finish();break}run.given[run.i]=n;rememberQ();$('main').innerHTML=running();break
case 'jump':run.i=n;rememberQ();render();break
case 'submit':modal('Nộp bài thi?',`<p>Bạn đã trả lời ${run.given.filter(Boolean).length}/${run.q.length} câu. Câu chưa chọn sẽ tính là sai.</p><div class="row actions">${btn('Chấm điểm','finish')}${btn('Làm tiếp','close','btn light')}</div>`);break
case 'finish':finish();break
case 'advance':if(run.i+1>=run.q.length)finish();else{run.i++;rememberQ();render()}break
case 'game':go('game/'+n);break
case 'begin':$('main').innerHTML=game(n,true);tick(match.start+60000,()=>gameEnd(false));break
case 'match':pair(n,j,el);break
case 'labreset':document.querySelectorAll('.lab input').forEach(i=>i.value=i.defaultValue);updateLab();break
case 'testlab':updateLab(true);break
}
})
document.addEventListener('input',e=>{
let t=e.target
writtenInput(t);benchInput(t)
if(t.dataset.note!=null){S.note[t.dataset.note]=t.value;save()}
if(t.closest('.lab'))updateLab()
if(t.id==='search'){
let root=t.closest('dialog,main'),found=false
root.querySelectorAll('.entry,[data-filter]').forEach(x=>{x.hidden=!norm((x.dataset.filter||'')+' '+x.textContent).replaceAll('_','').includes(norm(t.value.trim()).replaceAll('_',''));if(!x.hidden)found=true})
root.querySelector('#nothing').hidden=found
}
})
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();find()}})
window.addEventListener('hashchange',render)
render()
restoreSession()
