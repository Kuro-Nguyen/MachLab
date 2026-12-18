// Loaded only on sign-in, never required to study as a guest.
import {initializeApp} from "firebase/app"
import {initializeAuth,browserSessionPersistence,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,connectAuthEmulator} from "firebase/auth"
import {getFirestore,collection,doc,getDocs,query,limit,writeBatch,serverTimestamp,connectFirestoreEmulator} from "firebase/firestore/lite"
import config from './firebase-config.js'
const app=initializeApp(config)
const auth=initializeAuth(app,{persistence:browserSessionPersistence})
const db=getFirestore(app)
if(config.projectId==='demo-machlab'&&['localhost','127.0.0.1'].includes(location.hostname)){
 connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true})
 connectFirestoreEmulator(db,'127.0.0.1',8088)
}
export async function identify(mode,email,password){
 await auth.authStateReady()
 if(mode==='register')await createUserWithEmailAndPassword(auth,email,password)
 if(mode==='login')await signInWithEmailAndPassword(auth,email,password)
 if(!auth.currentUser)throw Error('session')
 const {uid,email:mail}=auth.currentUser
 return {uid,email:mail}
}
export const reset=email=>sendPasswordResetEmail(auth,email)
export const leave=()=>signOut(auth)
function shelf(uid){
 if(auth.currentUser?.uid!==uid)throw Error('session')
 return collection(db,'users',uid,'studyData')
}
export async function read(uid){
 const snap=await getDocs(query(shelf(uid),limit(62)))
 return Object.fromEntries(snap.docs.map(d=>[d.id,d.data()]))
}
export async function write(uid,changes){
 const ref=shelf(uid),batch=writeBatch(db)
 for(const [id,{rev,payload}] of changes){
  if(new TextEncoder().encode(payload).length>990000||payload.length>850000)throw Error('large')
  batch.set(doc(ref,id),{rev,payload,updatedAt:serverTimestamp()})
 }
 await batch.commit()
}
