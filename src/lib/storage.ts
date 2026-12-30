import { connectFirestoreEmulator, doc, getFirestore, type Firestore } from 'firebase/firestore'
import { getReviveAuth, localAuth } from './auth'

let store: Firestore | undefined
export function profileRef(uid: string) {
  if (!store) {
    store = getFirestore(getReviveAuth().app)
    if (localAuth) connectFirestoreEmulator(store, '127.0.0.1', 8087)
  }
  return doc(store, 'profiles', uid)
}
