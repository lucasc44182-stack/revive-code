import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'

export const localAuth =
  process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_USE_AUTH_EMULATOR === 'true'

const config = localAuth
  ? {
      apiKey: 'demo-revive',
      projectId: 'demo-revive',
      appId: 'demo-revive',
    }
  : {
      apiKey: 'AIzaSyC7762j7M2dVNtjslwSHFRgYvcRMlo1zPk',
      projectId: 'revive-10d99',
      appId: '1:505862134807:web:c638edc42dd6917103d052',
      authDomain: 'revive-10d99.firebaseapp.com',
    }

let instance: Auth | undefined

export function getReviveAuth() {
  if (!instance) {
    const app = initializeApp(config, localAuth ? 'revive-local' : 'revive')
    instance = getAuth(app)
    if (localAuth && !instance.emulatorConfig) {
      connectAuthEmulator(instance, 'http://127.0.0.1:9099', { disableWarnings: true })
    }
  }
  return instance
}
