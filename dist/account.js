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
 return '<div class="userPanel"><div class="row"><span class="userInitial">'+esc(identity.email[0].toUpperCase())+'</span><b>'+esc(identity.email)+'</b></div><p id="syncState" role="status">'+esc(syncMessage)+'</p><div class="row actions">'+btn('Đồng bộ ngay','auth/sync')+(identity.password?btn('Đặt lại mật khẩu','auth/reset','text'):'')+btn('Đăng xuất','auth/out','text')+'</div>'+(conflict?btn('Xem cách xử lý xung đột','auth/resolve','text'):'')+'</div>'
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
 if(typeof navigator!=='undefined'&&navigator.onLine===false){
  setStatus('Bạn đang ngoại tuyến. Bản tạm sẽ được gửi khi có mạng.');return false
 }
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
 try{return await syncing}finally{syncing=null;queueMicrotask(receiveProgress)}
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
 'auth/popup-closed-by-user':'Bạn đã đóng cửa sổ đăng nhập Google.',
 'auth/cancelled-popup-request':'Một cửa sổ đăng nhập Google khác đang mở.',
 'auth/popup-blocked':'Hãy cho phép cửa sổ bật lên và mở MạchLab bằng Chrome hoặc Safari.',
 'auth/unauthorized-domain':'Địa chỉ trang này chưa được đăng ký với Firebase. Hãy dùng đường dẫn chính của MạchLab.',
 'auth/account-exists-with-different-credential':'Email này có tài khoản dùng phương thức khác. Hãy đăng nhập bằng phương thức đã dùng trước đây.',
 'auth/operation-not-allowed':'Dự án Firebase này chưa bật đăng nhập Google.',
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
 ${reset?'':googleButton()+'<div class="altLogin">hoặc dùng email</div>'}
 <label>Email<input required type="email" maxlength="254" name="email" autocomplete="email" placeholder="ban@example.com" value="${esc(identity?.email||'')}" ${identity?'readonly':''}></label>
 ${reset?'':`<label>Mật khẩu<input type="password" name="password" required minlength="${reg?8:6}" maxlength="256" autocomplete="${reg?'new-password':'current-password'}" placeholder="${reg?'Ít nhất 8 ký tự':'Nhập mật khẩu'}"></label>`}
 ${reg?'<label>Nhập lại mật khẩu<input required type="password" name="confirm" autocomplete="new-password"></label>':''}
 ${reset?'':'<label class="userCheck"><input type="checkbox" name="copy" id="guestCopy"> Sao chép tiến độ khách trên máy này nếu tài khoản chưa có bản lưu</label>'}
 <div id="authError" role="alert"></div>
 <button type="submit" class="btn full">${reset?'Gửi liên kết':heading}</button>
 <div class="row actions">${identity?btn('Quay lại','profile','text'):reg||reset?btn('Đã có tài khoản · Đăng nhập','auth/login','text'):btn('Tạo tài khoản','auth/register','text')+btn('Quên mật khẩu?','auth/reset','text')}</div>
 <small>Phiên đăng nhập được giữ trong thẻ này. Bạn có thể học với tư cách khách bất cứ lúc nào.</small></form>`)
 const form=$('#authForm')
 if(!reset)prepareGoogle()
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
   await enterAccount(api,user,values.has('copy'))
  }catch(err){message.textContent=authError(err);if(!identity)await cloudAPI?.leave().catch(()=>{})}
  finally{accountBusy=false;submit.disabled=false;receiveProgress()}
 }
}
async function accountAction(mode){
 if(accountBusy)return
 if(mode==='open')return identity||offlineFile?profile():authForm('login')
 if(mode==='google')return googleLogin()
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
   unsubscribe?.();waitingRecords=null;await cloudAPI.leave();sessionStorage.removeItem(sessionKey);identity=null;location.reload();return
  }
  if(mode==='sync'&&!await flushCloud()){profile();return}
  const before=JSON.stringify(snapshots())
  const records=await cloudAPI.read(identity.uid)
  if(before!==JSON.stringify(snapshots())){toast('Đã có thay đổi mới trong thẻ này. Hãy đồng bộ lại.');return}
  loadRecords(records);remember();watchAccount();setStatus('Đã lấy bản mới nhất từ Firebase.');render();profile()
 }catch(e){toast(authError(e))}
 finally{accountBusy=false;receiveProgress()}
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
 finally{main.inert=false;accountBusy=false;render();if(identity)watchAccount()}
}
window.addEventListener('online',()=>flushCloud())
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushCloud();else receiveProgress()})
// Start watching only after the authenticated profile has been loaded.
let unsubscribe=null, waitingRecords=null, applyingCloud=false
function watchAccount(){
 unsubscribe?.()
 waitingRecords=null
 if(!identity)return
 const uid=identity.uid
 unsubscribe=cloudAPI.listen(uid,records=>{
  if(identity?.uid!==uid)return
  waitingRecords=records
  receiveProgress()
 },()=>setStatus('Tạm ngừng cập nhật trực tiếp. Hãy chọn Đồng bộ ngay để thử lại.'))
}
function receiveProgress(){
 if(!waitingRecords||!identity||syncing||conflict||accountBusy||applyingCloud)return
 const records=waitingRecords
 const fresh=Object.keys(records).filter(k=>records[k].rev>(versions[k]?.rev||0))
 if(!fresh.length){waitingRecords=null;return}
 const local=new Set(changes().map(([key])=>key))
 if(fresh.some(k=>local.has(k))){
  conflict=true
  setStatus('Hai thiết bị vừa sửa cùng một bản lưu. Hãy chọn bản cần giữ.')
  if(document.querySelector('#syncState'))profile()
  toast('Có hai bản khác nhau. Mở hồ sơ để kiểm tra trước khi đồng bộ.')
  return
 }
 // A focused editor, an active timed test and hand-drawn strokes must not be interrupted.
 const active=document.activeElement
 const inProfile=!!document.querySelector('#syncState')
 if(local.size||document.hidden||active?.matches('input,textarea,[contenteditable=true]')||
    (popup.open&&!inProfile)||pen||(!inProfile&&/^#(run|game|lab|flow)(\/|$)/.test(location.hash))){
  setStatus('Có tiến độ mới. Chọn Đồng bộ ngay sau khi hoàn tất thao tác.')
  return
 }
 const merged={...versions}
 for(const k of fresh)merged[k]=records[k]
 try{
  const y=window.scrollY
  applyingCloud=true
  loadRecords(merged);remember();waitingRecords=null
  setStatus('Đã nhận tiến độ từ thiết bị khác lúc '+new Date().toLocaleTimeString('vi-VN'))
  render()
  if(inProfile)profile()
  else window.scrollTo(0,y)
 }catch{setStatus('Chưa đọc được bản lưu mới. Hãy thử Đồng bộ ngay.')}
 finally{applyingCloud=false}
}
window.addEventListener('hashchange',()=>setTimeout(receiveProgress,0))
window.addEventListener('focus',()=>setTimeout(receiveProgress,0))
document.addEventListener('focusout',()=>setTimeout(receiveProgress,120))
function googleButton(){
 return `<button type="button" class="gLogin" data-a="auth/google" disabled>
 <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.26 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.16a11 11 0 0 0 0 9.9l3.68-2.84Z"/><path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.54 10.54 0 0 0 12 1a11 11 0 0 0-9.84 6.05l3.68 2.84C6.71 7.29 9.14 5.36 12 5.36Z"/></svg>
 <span>Tiếp tục với Google</span></button>`
}
function prepareGoogle(){
 const button=document.querySelector('.gLogin')
 if(!button)return
 getClient().then(()=>{button.disabled=false}).catch(()=>{
  button.disabled=false
  button.querySelector('span').textContent='Thử kết nối lại với Google'
 })
}
async function enterAccount(api,user,copy){
 const records=await api.read(user.uid)
 if(copy&&!Object.keys(records).length){versions={};conflict=false;run=null}
 else loadRecords(records)
 identity=user;remember();render()
 await flushCloud();watchAccount();profile()
}
async function googleLogin(){
 if(identity||accountBusy)return
 if(!cloudAPI){prepareGoogle();toast('Đang tải Firebase. Hãy bấm lại khi nút Google sẵn sàng.');return}
 const copy=document.querySelector('#guestCopy')?.checked
 const error=document.querySelector('#authError')
 const b=document.querySelector('.gLogin')
 if(!b)return
 b.disabled=true;accountBusy=true
 b.querySelector('span').textContent='Đang chờ Google…'
 if(error)error.textContent=''
 try{
  const user=await cloudAPI.identify('google')
  await enterAccount(cloudAPI,user,copy)
 }catch(e){
  if(error?.isConnected)error.textContent=authError(e)
  else toast(authError(e))
  if(!identity)await cloudAPI.leave().catch(()=>{})
 }finally{
  b.disabled=false;b.querySelector('span').textContent='Tiếp tục với Google'
  accountBusy=false;receiveProgress()
 }
}
