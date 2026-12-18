// Loaded only on sign-in, never required to study as a guest.
import {initializeApp} from "firebase/app"
import {initializeAuth,GoogleAuthProvider,signInWithPopup,browserPopupRedirectResolver,browserSessionPersistence,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,connectAuthEmulator} from "firebase/auth"
import {getFirestore,collection,doc,getDocsFromServer,onSnapshot,query,limit,writeBatch,serverTimestamp,connectFirestoreEmulator} from "firebase/firestore"
import config from './firebase-config.js'
const app=initializeApp(config)
const auth=initializeAuth(app,{persistence:browserSessionPersistence})
auth.languageCode='vi'
const db=getFirestore(app)
const google=new GoogleAuthProvider()
google.setCustomParameters({prompt:'select_account'})
if(config.projectId==='demo-machlab'&&['localhost','127.0.0.1'].includes(location.hostname)){
 connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true})
 connectFirestoreEmulator(db,'127.0.0.1',8088)
}
export async function identify(mode,email,password){
 // Open the popup in the same user gesture, particularly important on iOS.
 if(mode==='google')await signInWithPopup(auth,google,browserPopupRedirectResolver)
 else await auth.authStateReady()
 if(mode==='register')await createUserWithEmailAndPassword(auth,email,password)
 if(mode==='login')await signInWithEmailAndPassword(auth,email,password)
 if(!auth.currentUser)throw Error('session')
 const {uid,email:mail}=auth.currentUser
 return {uid,email:mail||'Người học',password:auth.currentUser.providerData.some(p=>p.providerId==='password')}
}
export const reset=email=>sendPasswordResetEmail(auth,email)
export const leave=()=>signOut(auth)
function shelf(uid){
 if(auth.currentUser?.uid!==uid)throw Error('session')
 return collection(db,'users',uid,'studyData')
}
export async function read(uid){
 const snap=await getDocsFromServer(query(shelf(uid),limit(62)))
 return Object.fromEntries(snap.docs.map(d=>[d.id,d.data()]))
}
export function listen(uid,onChange,onError){
 return onSnapshot(query(shelf(uid),limit(62)),{includeMetadataChanges:true},snap=>{
  if(snap.metadata.hasPendingWrites||snap.metadata.fromCache||auth.currentUser?.uid!==uid)return
  onChange(Object.fromEntries(snap.docs.map(d=>[d.id,d.data()])))
 },onError)
}
export async function write(uid,changes){
 const ref=shelf(uid),batch=writeBatch(db)
 for(const [id,{rev,payload}] of changes){
  if(new TextEncoder().encode(payload).length>990000||payload.length>850000)throw Error('large')
  batch.set(doc(ref,id),{rev,payload,updatedAt:serverTimestamp()})
 }
 await batch.commit()
}
