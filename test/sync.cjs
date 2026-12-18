// Two isolated app instances connected to the same emulator user.
const assert = require('node:assert/strict')
const {initializeApp,deleteApp}=require('firebase/app')
const {getAuth,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut}=require('firebase/auth')
const {getFirestore,connectFirestoreEmulator,serverTimestamp,writeBatch,collection,query,limit,onSnapshot,doc,getDocFromServer}=require('firebase/firestore')
function device(name) {
 const app=initializeApp({projectId:'demo-machlab',apiKey:'demo-only'},name)
 const auth=getAuth(app),db=getFirestore(app)
 connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true})
 connectFirestoreEmulator(db,'127.0.0.1',8088)
 return {app,auth,db}
}
function until(client,id,rev){
 const path=collection(client.db,'users',client.auth.currentUser.uid,'studyData')
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{stop();reject(Error('Timeout '+id))},20000)
  const stop=onSnapshot(query(path,limit(62)),{includeMetadataChanges:true},snapshot=>{
   if(snapshot.metadata.hasPendingWrites||snapshot.metadata.fromCache)return
   const match=snapshot.docs.find(d=>d.id===id&&d.data().rev===rev)
   if(match){stop();clearTimeout(timer);resolve(JSON.parse(match.data().payload))}
  },err=>{clearTimeout(timer);reject(err)})
 })
}
async function main(){
 const a=device('desktop'),b=device('mobile')
 try{
  const mail='sync-'+Date.now()+'@example.test',pass='emulator-'+Date.now()
  const {user}=await createUserWithEmailAndPassword(a.auth,mail,pass)
  const remote=await signInWithEmailAndPassword(b.auth,mail,pass)
  assert.equal(user.uid,remote.user.uid)
  const ref=(x,k)=>doc(x.db,'users',user.uid,'studyData',k)
  const snap=(obj,rev)=>({rev,payload:JSON.stringify(obj),updatedAt:serverTimestamp()})
  const study={s:{read:{0:true},note:{0:'Diode silicon'},stars:{0:true}},q:{right:{1020:true},open:{}}}
  const paper={ids:[42],pos:0,done:false,deadline:0,data:{42:{txt:'VGS = -1 V',nums:['-1','',''],paths:['M1 1L9 9'],check:[false,false,false,false]}}}
  const toB=Promise.all([until(b,'study',1),until(b,'paper-42',1)])
  const batch=writeBatch(a.db)
  batch.set(ref(a,'study'),snap(study,1))
  batch.set(ref(a,'paper-42'),snap(paper,1))
  await batch.commit()
  assert.deepEqual(await toB,[study,paper])
  const toA=until(a,'study',2)
  study.s.note[0]='Bổ sung từ thiết bị B'
  await writeBatch(b.db).set(ref(b,'study'),snap(study,2)).commit()
  assert.deepEqual(await toA,study)
  await assert.rejects(writeBatch(a.db).set(ref(a,'study'),snap({},2)).commit(),e=>e.code==='permission-denied')
  await signOut(b.auth)
  await signInWithEmailAndPassword(b.auth,mail,pass)
  assert.deepEqual(JSON.parse((await getDocFromServer(ref(b,'study'))).data().payload),study)
  console.log('PASS: desktop to mobile, mobile to desktop, note, quiz, draft, drawing, sign-in restore and stale-write rejection')
 } finally {await Promise.all([deleteApp(a.app),deleteApp(b.app)])}
}
main().catch(err=>{console.error(err);process.exitCode=1})
