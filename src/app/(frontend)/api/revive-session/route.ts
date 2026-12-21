import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { parsePreferences, type MemberView } from '@/lib/onboarding'

const reply = (data: { member: MemberView | null } | { error: string }, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } })

function memberView(user: { firstName: string; preferences?: unknown }): MemberView {
  return { firstName: user.firstName, preferences: parsePreferences(user.preferences) }
}

export async function GET() {
  try {
    const user = await appAuth.currentUser()
    return reply({ member: user ? memberView(user) : null })
  } catch {
    return reply({ error: 'We couldn’t check your session. Please try again.' }, 503)
  }
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get('sec-fetch-site')
  if (fetchSite && fetchSite !== 'same-origin') return reply({ error: 'Please use the REVIVE site.' }, 403)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return reply({ error: 'Invalid request.' }, 415)
  }
  const input: unknown = await request.json().catch(() => null)
  if (!input || typeof input !== 'object') return reply({ error: 'Invalid request.' }, 400)
  const data = input as Record<string, unknown>

  if (data.action === 'logout') {
    await appAuth.logout().catch(() => {})
    return reply({ member: null })
  }

  try {
    if (data.action === 'signup' || data.action === 'login') {
      const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
      const password = typeof data.password === 'string' ? data.password : ''
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return reply({ error: 'Enter a valid email address.' }, 400)
      }
      if (!password || password.length > 128 || (data.action === 'signup' && password.length < 12)) {
        return reply({ error: data.action === 'signup' ? 'Use a password with 12–128 characters.' : 'Enter your password.' }, 400)
      }
      if (data.action === 'signup') {
        const firstName = typeof data.firstName === 'string' ? data.firstName.trim() : ''
        if (!firstName || firstName.length > 60) return reply({ error: 'Enter a first name up to 60 characters.' }, 400)
        const payload = await getPayloadClient()
        try {
          await payload.create({
            collection: 'users',
            data: { firstName, email, password },
            context: { reviveSignup: true },
            overrideAccess: false,
          })
        } catch {
          return reply({ error: 'We couldn’t create an account with those details. If you already have an account, try signing in.' }, 400)
        }
      }
      try {
        const user = await appAuth.login(email, password)
        return reply({ member: memberView(user) })
      } catch {
        return data.action === 'signup'
          ? reply({ error: 'Your account was created, but we couldn’t sign you in. Use the sign-in form to continue.' }, 503)
          : reply({ error: 'We couldn’t sign you in. Check your email and password, or try again later.' }, 401)
      }
    }

    if (data.action === 'save') {
      const user = await appAuth.currentUser()
      if (!user) return reply({ error: 'Your session ended. Sign in again to save your answers.' }, 401)
      const preferences = parsePreferences(data.preferences)
      if (!preferences) return reply({ error: 'Choose an answer to each question before saving.' }, 400)
      const payload = await getPayloadClient()
      const updated = await payload.update({
        collection: 'users',
        id: user.id,
        data: { preferences },
        user,
        overrideAccess: false,
      })
      return reply({ member: memberView(updated) })
    }
  } catch {
    return reply({ error: 'REVIVE couldn’t complete that request. Please try again.' }, 503)
  }
  return reply({ error: 'Invalid request.' }, 400)
}
