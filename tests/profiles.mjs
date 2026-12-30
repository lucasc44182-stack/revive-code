// Run against the local Auth and Firestore emulators only.
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import {
  connectFirestoreEmulator,
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  getDocs,
  collection,
  terminate,
} from 'firebase/firestore'
import assert from 'node:assert/strict'
const app = initializeApp({ apiKey: 'demo-revive', projectId: 'demo-revive' })
const auth = getAuth(app)
connectAuthEmulator(auth, 'http://127.0.0.1:9099')
const db = getFirestore(app)
connectFirestoreEmulator(db, '127.0.0.1', 8087)
const account = async () =>
  (
    await createUserWithEmailAndPassword(
      auth,
      crypto.randomUUID() + '@example.invalid',
      crypto.randomUUID(),
    )
  ).user
const deny = (promise) => assert.rejects(promise, (e) => e.code === 'permission-denied')
const profile = {
  goal: 'Build strength',
  activity: 'Walking',
  exercise: '3',
  lifting: '2',
  sleep: '',
  health: '',
  injuries: [],
}
try {
  await deny(getDoc(doc(db, 'profiles', 'guest')))
  const a = await account()
  const temp = doc(db, 'profiles', a.uid)
  await setDoc(temp, profile)
  await deleteDoc(temp)
  assert.equal((await getDoc(temp)).exists(), false)
  const ref = doc(db, 'profiles', a.uid)
  await deny(setDoc(ref, { ...profile, role: 'admin' }))
  await setDoc(ref, profile)
  assert.deepEqual((await getDoc(ref)).data(), profile)
  await setDoc(ref, { ...profile, injuries: ['ACL injury', 'Hamstring'] })
  for (const bad of [
    { role: 'admin' },
    { goal: 1 },
    { lifting: '7' },
    { health: 'free text' },
    { injuries: ['bad'] },
    { injuries: ['Head', 'Head'] },
    { injuries: ['Head', 'Elbow', 'Chest', 'Wrist', 'Hip', 'Foot', 'Calf'] },
  ]) {
    await deny(setDoc(ref, { ...profile, ...bad }))
  }
  await deny(getDocs(collection(db, 'profiles')))
  await deny(setDoc(doc(ref, 'nested', 'test'), profile))
  const b = await account()
  await deny(getDoc(ref))
  await deny(setDoc(ref, profile))
  await deny(deleteDoc(ref))
  await b.delete()
  await setDoc(doc(db, 'profiles', b.uid), profile).then(
    () => assert.fail('signed-out write'),
    (e) => assert.equal(e.code, 'permission-denied'),
  )

  console.log('Ownership, schema, update and query checks passed')
} finally {
  await terminate(db)
}
