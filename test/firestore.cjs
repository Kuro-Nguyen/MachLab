const {initializeTestEnvironment,assertFails,assertSucceeds}=require('@firebase/rules-unit-testing')
const {doc,setDoc,getDoc,getDocs,collection,limit,query,serverTimestamp,deleteDoc}=require('firebase/firestore')
const projectId='demo-machlab'
async function main(){
 const env=await initializeTestEnvironment({projectId,firestore:{rules:require('fs').readFileSync('firestore.rules','utf8')}})
 try {
 const owner=env.authenticatedContext('mai').firestore()
 const other=env.authenticatedContext('minh').firestore()
 const anon=env.unauthenticatedContext().firestore()
 const ref=(db,key='study')=>doc(db,'users/mai/studyData/'+key)
 const create=(rev=1)=>({payload:'{}',rev,updatedAt:serverTimestamp()})
 await assertSucceeds(setDoc(ref(owner),create()))
 await assertSucceeds(setDoc(ref(owner,'paper-60'),create()))
 await assertSucceeds(getDoc(ref(owner)))
 await assertSucceeds(getDocs(query(collection(owner,'users/mai/studyData'),limit(62))))
 for(const stranger of [anon,other]){
  await assertFails(getDoc(ref(stranger)))
  await assertFails(setDoc(ref(stranger),create(2)))
  await assertFails(setDoc(ref(stranger,'paper-1'),create()))
  await assertFails(getDocs(query(collection(stranger,'users/mai/studyData'),limit(62))))
 }
 await assertFails(setDoc(ref(owner,'paper-61'),create()))
 await assertFails(setDoc(ref(owner),create()))
 for (const patch of [{rev:99},{payload:5},{admin:true},{payload:'a'.repeat(850001)},{updatedAt:new Date(0)}]) await assertFails(setDoc(ref(owner),{...create(2),...patch}))
 await assertFails(deleteDoc(ref(owner)))
 await assertSucceeds(setDoc(ref(owner),create(2)))
 console.log('PASS Firestore: owner, revisions, private reads, schema, limits, cross-account denial')
 }finally{await env.cleanup()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
