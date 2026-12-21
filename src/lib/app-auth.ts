import { cookies } from 'next/headers'
import { createPayloadRequest, logoutOperation } from 'payload'
import { getPayloadClient } from '@/lib/payload'

const sessionName = 'app-session'

export function createAppAuth(appUserCollection: 'users') {
  async function currentUser() {
    const token = (await cookies()).get(sessionName)?.value
    if (!token) return null
    const payload = await getPayloadClient()
    const isolatedHeaders = new Headers({ Authorization: `JWT ${token}` })
    const { user } = await payload.auth({ headers: isolatedHeaders })
    return user?.collection === appUserCollection ? user : null
  }

  async function login(email: string, password: string) {
    const payload = await getPayloadClient()
    const result = await payload.login({
      collection: appUserCollection,
      data: { email, password },
      overrideAccess: false,
    })
    if (!result.token || !result.exp || !result.user) throw new Error('Session unavailable')
    const secure = process.env.NODE_ENV === 'production' || process.env.FIGMA_PUBLIC_URL?.startsWith('https://') === true
    ;(await cookies()).set(sessionName, result.token, {
      path: '/',
      httpOnly: true,
      secure,
      sameSite: secure ? 'none' : 'lax',
      partitioned: secure,
      expires: new Date(result.exp * 1000),
    })
    return result.user
  }

  async function logout() {
    const store = await cookies()
    try {
      const user = await currentUser()
      if (user) {
        const payload = await getPayloadClient()
        await logoutOperation({
          collection: payload.collections[appUserCollection],
          req: await createPayloadRequest({ payload, user }),
        })
      }
    } finally {
      const secure = process.env.NODE_ENV === 'production' || process.env.FIGMA_PUBLIC_URL?.startsWith('https://') === true
      store.set(sessionName, '', { path: '/', httpOnly: true, secure, sameSite: secure ? 'none' : 'lax', partitioned: secure, maxAge: 0 })
    }
  }

  return { currentUser, login, logout }
}

export const appAuth = createAppAuth('users')
