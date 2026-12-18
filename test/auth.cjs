const assert=require('node:assert/strict')
const {initializeApp,deleteApp}=require('firebase/app')
const {getAuth,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail}=require('firebase/auth')
const {getFirestore,connectFirestoreEmulator,doc,getDoc,setDoc,serverTimestamp}=require('firebase/firestore/lite')
async function main(){
 const app=initializeApp({projectId:'demo-machlab',apiKey:'demo-only'})
 try{
 const auth=getAuth(app),db=getFirestore(app)
 connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true})
 connectFirestoreEmulator(db,'127.0.0.1',8088)
 const mail='student'+Date.now()+'@example.test',pass='example-'+Date.now()
 let {user}=await createUserWithEmailAndPassword(auth,mail,pass)
 const d=doc(db,'users',user.uid,'studyData','study')
 await setDoc(d,{payload:'{"mcq":600}',rev:1,updatedAt:serverTimestamp()})
 await signOut(auth)
 await assert.rejects(getDoc(d))
 await signInWithEmailAndPassword(auth,mail,pass)
 assert.equal((await getDoc(d)).data().rev,1)
 await sendPasswordResetEmail(auth,mail)
 await signOut(auth)
 console.log('PASS Auth: register, private storage, logout, login, restore, reset request')
 }finally{await deleteApp(app)}
}
main().catch(e=>{console.error(e);process.exitCode=1})
