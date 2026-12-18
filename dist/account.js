// Guest keys remain independent. Signed-in copies live in this tab and in the owner's Firestore path.
let identity=null, cloudAPI=null, versions={}, pendingSync=null, syncing=null, accountBusy=false, syncMessage='', conflict=false
const offlineFile=location.protocol==='file:'
const initialStudy=()=>({read:{},correct:{},wrong:{},stars:{},note:{},days:{},games:{},history:[],mode:'grid',last:0,labwins:{}})
const initialMCQ=()=>({seen:{},right:{},miss:{},size:10,open:{},lastKey:null})
const sessionKey='machlab-cloud-v1'
function accountBadge(){
 return identity?'<span class="userInitial">'+esc(identity.email.slice(0,1).toUpperCase())+'</span>':('<span class="avatar"></span><span class="signinHint">'+(offlineFile?'Hồ sơ':'Đăng nhập')+'</span>')
}
function accountPanel(){
 if(offlineFile)return '<div class="userPanel">Bản ngoại tuyến lưu trên thiết bị. Mở trang trực tuyến để sử dụng tài khoản Firebase.</div>'
 if(!identity)return '<div class="userPanel"><h3>Học trên nhiều thiết bị</h3><p>Đăng nhập để đồng bộ tiến độ, bài làm và ghi chú. Dữ liệu khách vẫn được giữ riêng trên thiết bị.</p><div class="row actions">'+btn('Đăng nhập','auth/login')+btn('Tạo tài khoản','auth/register','btn light')+'</div></div>'
 return '<div class="userPanel"><div class="row"><span class="userInitial">'+esc(identity.email[0].toUpperCase())+'</span><b>'+esc(identity.email)+'</b></div><p id="syncState" role="status">'+esc(syncMessage)+'</p><div class="row actions">'+btn('Đồng bộ ngay','auth/sync')+btn('Đặt lại mật khẩu','auth/reset','text')+btn('Đăng xuất','auth/out','text')+'</div>'+(conflict?btn('Xem cách xử lý xung đột','auth/resolve','text'):'')+'</div>'
}
function setStatus(msg){
 syncMessage=msg
 const node=document.querySelector('#syncState')
 if(node)node.textContent=msg
}
function snapshots(){
 const records={study:JSON.stringify({s:S,q:studyQuiz})}
 for(const [k,v] of Object.entries(W))records['paper-'+k]=JSON.stringify(v)
 return records
}
function remember(){
 if(!identity)return
 try{sessionStorage.setItem(sessionKey,JSON.stringify({uid:identity.uid,versions,s:S,q:studyQuiz,w:W}))}
 catch{setStatus('Thiếu bộ nhớ tạm. Giữ thẻ mở đến khi đồng bộ xong.')}
}
function saveLocal(key,value){
 if(!identity){localStorage.setItem(key,JSON.stringify(value));return}
 remember()
 if(!conflict)setStatus('Đang chờ đồng bộ…')
 clearTimeout(pendingSync)
 pendingSync=setTimeout(()=>flushCloud(),1800)
}
function changes(){
 return Object.entries(snapshots()).filter(([id,v])=>versions[id]?.payload!==v)
  .map(([id,payload])=>[id,{payload,rev:(versions[id]?.rev||0)+1}])
}
async function flushCloud(){
 clearTimeout(pendingSync)
 if(!identity||conflict)return false
 if(syncing)return syncing
 syncing=(async()=>{
  try{
   for(let list=changes();list.length;list=changes()){
    setStatus('Đang lưu lên Firebase…')
    await cloudAPI.write(identity.uid,list)
    for(const [id,record] of list)versions[id]=record
    remember()
   }
   setStatus('Đã đồng bộ lúc '+new Date().toLocaleTimeString('vi-VN'))
   return true
  }catch(e){
   conflict=e.code==='permission-denied'
   const message=conflict?'Bản trên mây đã thay đổi hoặc bạn không có quyền ghi. Mở hồ sơ để kiểm tra.':e.message==='large'?'Bài quá lớn để đồng bộ. Hãy giảm số nét vẽ.':'Chưa đồng bộ được. Giữ thẻ mở rồi thử lại khi có mạng.'
   setStatus(message);toast(message);return false
  }
 })()
 try{return await syncing}finally{syncing=null}
}
// Never render arbitrary markup from stored data. Free text is escaped by the editors.
function unpack(raw){
 const data=JSON.parse(raw,(key,v)=>{
  if(['__proto__','prototype','constructor'].includes(key))throw Error('data')
  return v
 })
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('data')
 return data
}
function loadRecords(records){
 const base=records.study?unpack(records.study.payload):{}
 let s={...initialStudy(),...base.s},q={...initialMCQ(),...base.q},w={}
 const unsafe=x=>typeof x!=='string'||/[<>"']/.test(x)
 if(!ls[s.last]||!['grid','list'].includes(s.mode)||!Array.isArray(s.history)||!q.open)throw Error('data')
 s.history=s.history.filter(h=>!unsafe(h.date)&&!unsafe(String(h.score)))
 for(const [k,v] of Object.entries(s.games))if(!Number.isFinite(v))delete s.games[k]
 for(const [key,v] of Object.entries(q.open)){
  if(!/^[a-z0-9-]+$/i.test(key)||v.key!==key||unsafe(v.name)||!Array.isArray(v.q)||v.q.some(n=>!Number.isInteger(n)||!itemOf(n))||!Array.isArray(v.order)||!Array.isArray(v.given)||!Number.isInteger(v.i)||v.i<0||v.i>=v.q.length||!['all',0,1,2,3,4,5,'0','1','2','3','4','5'].includes(v.c)&&v.c!==undefined)delete q.open[key]
 }
 for(const [key,record] of Object.entries(records)){
  if(!/^paper-\d+$/.test(key))continue
  const n=Number(key.slice(6)),v=unpack(record.payload)
  if(!Array.isArray(v.ids)||!v.ids[v.pos]&&v.ids[v.pos]!==0||v.ids.some(i=>!Number.isInteger(i)||!papers[i]||!v.data?.[i])||(v.date&&unsafe(v.date)))throw Error('data')
  w[n]=v
 }
 S=s;W=w;studyQuiz=q;run=null;versions=records;conflict=false
}
async function getClient(){
 if(!cloudAPI){
  try{cloudAPI=await import('./vendor/cloud.js')}
  catch{throw Error('module')}
 }
 return cloudAPI
}
function authError(e){
 if(e.message==='module')return 'Không tải được Firebase. Kiểm tra mạng hoặc cấu hình bản web.'
 if(e.message==='data')return 'Không thể đọc dữ liệu đã lưu. Bản gốc vẫn được giữ nguyên.'
 return ({
 'auth/invalid-email':'Địa chỉ email chưa đúng.',
 'auth/weak-password':'Hãy dùng mật khẩu dài hơn và khó đoán hơn.',
 'auth/email-already-in-use':'Email này đã được đăng ký. Hãy đăng nhập hoặc đặt lại mật khẩu.',
 'auth/invalid-credential':'Email hoặc mật khẩu chưa đúng.',
 'auth/user-disabled':'Tài khoản đã bị vô hiệu hóa.',
 'auth/too-many-requests':'Đã thử quá nhiều lần. Hãy chờ rồi thử lại.',
 'auth/network-request-failed':'Không kết nối được Firebase. Hãy kiểm tra mạng.',
 'permission-denied':'Chưa có quyền truy cập bản lưu. Hãy đăng nhập lại.'
 })[e.code]||'Tạm thời chưa kết nối được tài khoản. Hãy thử lại.'
}
function authForm(mode){
 const reset=mode==='reset',reg=mode==='register'
 const heading=reset?'Đặt lại mật khẩu':reg?'Tạo tài khoản':'Đăng nhập'
 modal(heading,`<form id="authForm" class="authForm">
 <p>${reset?'Firebase sẽ gửi liên kết đặt lại mật khẩu qua email.':'Đồng bộ bài học, ghi chú, trắc nghiệm và bài tự luận qua Firebase.'}</p>
 <label>Email<input required type="email" maxlength="254" name="email" autocomplete="email" placeholder="ban@example.com" value="${esc(identity?.email||'')}" ${identity?'readonly':''}></label>
 ${reset?'':`<label>Mật khẩu<input type="password" name="password" required minlength="${reg?8:6}" maxlength="256" autocomplete="${reg?'new-password':'current-password'}" placeholder="${reg?'Ít nhất 8 ký tự':'Nhập mật khẩu'}"></label>`}
 ${reg?'<label>Nhập lại mật khẩu<input required type="password" name="confirm" autocomplete="new-password"></label><label class="userCheck"><input type="checkbox" name="copy"> Sao chép tiến độ, ghi chú và bài làm của khách vào tài khoản mới</label>':''}
 <div id="authError" role="alert"></div>
 <button type="submit" class="btn full">${reset?'Gửi liên kết':heading}</button>
 <div class="row actions">${identity?btn('Quay lại','profile','text'):reg||reset?btn('Đã có tài khoản · Đăng nhập','auth/login','text'):btn('Tạo tài khoản','auth/register','text')+btn('Quên mật khẩu?','auth/reset','text')}</div>
 <small>Phiên đăng nhập được giữ trong thẻ này. Bạn có thể học với tư cách khách bất cứ lúc nào.</small></form>`)
 const form=$('#authForm')
 form.onsubmit=async e=>{
  e.preventDefault()
  if(accountBusy)return
  const values=new FormData(form),email=String(values.get('email')).trim(),pass=values.get('password')
  const message=$('#authError'),submit=form.querySelector('[type=submit]')
  if(reg&&pass!==values.get('confirm')){message.textContent='Hai mật khẩu chưa khớp.';return}
  accountBusy=true;submit.disabled=true;message.textContent='Đang kết nối…'
  try{
   const api=await getClient()
   if(reset){await api.reset(email);modal('Kiểm tra hộp thư','<p>Nếu email có tài khoản, bạn sẽ nhận được liên kết đặt lại mật khẩu. Hãy xem cả mục thư rác.</p>'+btn('Quay lại','profile'));return}
   const user=await api.identify(mode,email,pass)
   const records=await api.read(user.uid)
   if(reg&&values.has('copy')&&!Object.keys(records).length){versions={};conflict=false}
   else loadRecords(records)
   identity=user;remember();render();await flushCloud();profile()
  }catch(err){message.textContent=authError(err);if(!identity)await cloudAPI?.leave().catch(()=>{})}
  finally{accountBusy=false;submit.disabled=false}
 }
}
async function accountAction(mode){
 if(accountBusy)return
 if(['login','register','reset'].includes(mode))return authForm(mode)
 if(!identity)return
 if(mode==='resolve')return modal('Chọn bản để giữ','<p>Tiến độ có thể đã thay đổi ở thiết bị khác. Bạn có thể tải bản trong thẻ này để lưu riêng trước khi lấy bản trên mây. Lấy bản trên mây sẽ thay các thay đổi chưa gửi trong thẻ này.</p><div class="row actions">'+btn('Tải bản trong thẻ','auth/export','btn light')+btn('Dùng bản trên mây','auth/pull')+'</div>')
 if(mode==='export'){
  const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([JSON.stringify({S,W,studyQuiz})],{type:'application/json'}));el.download='MachLab-tien-do.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3000);return
 }
 accountBusy=true
 try{
  if(mode==='out'||mode==='discard'){
   if(mode==='out'&&!await flushCloud())return modal('Còn dữ liệu chưa đồng bộ','<p>Đăng xuất ngay sẽ bỏ thay đổi chưa gửi trong thẻ này.</p><div class="row actions">'+btn('Quay lại','profile')+btn('Tải bản sao','auth/export','text')+btn('Vẫn đăng xuất','auth/discard','text')+'</div>')
   await cloudAPI.leave();sessionStorage.removeItem(sessionKey);identity=null;location.reload();return
  }
  if(mode==='sync'&&!await flushCloud()){profile();return}
  const before=JSON.stringify(snapshots())
  const records=await cloudAPI.read(identity.uid)
  if(before!==JSON.stringify(snapshots())){toast('Đã có thay đổi mới trong thẻ này. Hãy đồng bộ lại.');return}
  loadRecords(records);remember();setStatus('Đã lấy bản mới nhất từ Firebase.');render();profile()
 }catch(e){toast(authError(e))}
 finally{accountBusy=false}
}
async function restoreSession(){
 if(offlineFile||typeof sessionStorage==='undefined')return
 let cache
 try{cache=JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{}
 if(!cache)return
 accountBusy=true
 const main=$('main')
 main.inert=true
 modal('Đang khôi phục tiến độ','<p>Đang kiểm tra phiên đăng nhập của bạn…</p>')
 try{
  const api=await getClient(),user=await api.identify('resume')
  if(user.uid!==cache.uid)throw Error('session')
  S=cache.s;W=cache.w;studyQuiz=cache.q;versions=cache.versions;identity=user;run=null
  if(await flushCloud()) loadRecords(await api.read(user.uid))
  remember()
 }catch(e){if(!identity)toast('Không thể khôi phục phiên. Bạn đang học ở chế độ khách.');else setStatus('Đang dùng bản trong thẻ. Hãy đồng bộ khi có mạng.')}
 finally{main.inert=false;accountBusy=false;render()}
}
window.addEventListener('online',()=>flushCloud())
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushCloud()})
