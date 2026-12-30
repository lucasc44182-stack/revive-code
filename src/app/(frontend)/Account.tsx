'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import { getReviveAuth, localAuth } from '@/lib/auth'

type Mode = 'login' | 'register' | 'reset'

function explain(error: unknown) {
  const code = (error as { code?: string })?.code
  switch (code) {
    case 'auth/network-request-failed':
      return 'Could not reach the sign-in service. Try again shortly.'
    case 'auth/invalid-email':
      return 'Enter a valid email address.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait before trying again.'
    case 'auth/email-already-in-use':
      return 'Unable to register. Try logging in or resetting your password.'
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Try a longer password with letters, numbers and symbols.'
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Email or password is incorrect.'
    default:
      return 'Account service unavailable. Please try again later.'
  }
}

export default function Account({
  user,
  onChange,
}: {
  user: User | null
  onChange: (user: User | null, signup: boolean) => void
}) {
  const registering = useRef(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const [mode, setMode] = useState<Mode>('login')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState('')
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    return onAuthStateChanged(getReviveAuth(), (current) => {
      onChange(current, !!current && registering.current)
      registering.current = false
      if (current) dialog.current?.close()
      setReady(true)
    })
  }, [onChange])

  function switchMode(next: Mode) {
    setMode(next)
    setError('')
    setSent(false)
    setVisible(false)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    const password = String(data.get('password') ?? '')
    setError('')
    setBusy(true)
    try {
      const auth = getReviveAuth()
      if (user) {
        await signOut(auth)
        dialog.current?.close()
      } else if (mode === 'reset') {
        try {
          await sendPasswordResetEmail(auth, email.trim())
        } catch (e) {
          if ((e as { code?: string }).code !== 'auth/user-not-found') throw e
        }
        setSent(true)
      } else if (mode === 'register') {
        if (password !== data.get('confirm')) {
          setError('Passwords do not match.')
          return
        }
        registering.current = true
        await createUserWithEmailAndPassword(auth, email.trim(), password)
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password)
      }
    } catch (e) {
      registering.current = false
      setError(explain(e))
    } finally {
      setBusy(false)
    }
  }

  const title = user
    ? 'Your account'
    : mode === 'login'
      ? 'Log in'
      : mode === 'register'
        ? 'Create account'
        : 'Reset password'
  const field =
    'mt-2 w-full rounded-xl border border-white/20 bg-night px-4 py-3 text-base font-normal text-ink focus:border-lime'
  const link = 'min-h-10 text-sm font-semibold text-lime hover:underline'
  return (
    <>
      <button
        type="button"
        disabled={!ready || busy}
        onClick={() => {
          switchMode('login')
          setEmail('')
          dialog.current?.showModal()
        }}
        className="min-h-11 rounded-full border border-white/25 px-3 text-sm font-semibold whitespace-nowrap hover:border-lime hover:text-lime sm:px-5"
      >
        {user ? 'Account' : 'Log in'}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="account-title"
        onCancel={(event) => {
          if (busy) event.preventDefault()
        }}
        onClose={() => {
          dialog.current?.querySelector('form')?.reset()
          setEmail('')
          switchMode('login')
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-lime/20 bg-surface p-6 text-ink shadow-2xl backdrop:bg-black/80 sm:p-8"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-[.18em] text-lime">REVIVE / ACCOUNT</span>
          <button
            type="button"
            aria-label="Close account"
            disabled={busy}
            onClick={() => dialog.current?.close()}
            className="size-10 rounded-full border border-white/20 text-xl hover:border-lime"
          >
            ×
          </button>
        </div>
        <h2 id="account-title" className="my-4 font-display text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {localAuth && (
          <p className="mb-4 text-sm text-amber-200">
            Local test only. Use a made-up email and password.
          </p>
        )}
        <form onSubmit={submit} key={user?.uid ?? mode}>
          <fieldset
            disabled={busy}
            className="grid min-w-0 gap-4 text-sm font-semibold disabled:opacity-60"
          >
            {user ? (
              <div>
                <p className="text-muted">Signed in as</p>
                <p className="mt-1 break-all text-base">{user.email}</p>
                <p className="my-4 font-normal text-muted">
                  You can edit or delete your recovery profile on the dashboard.
                </p>
                <button type="button" className={link} onClick={() => dialog.current?.close()}>
                  Back to dashboard →
                </button>
              </div>
            ) : sent ? (
              <p role="status" className="font-normal">
                {localAuth
                  ? 'Check the local emulator log for the reset link.'
                  : 'If this address has an account, check your inbox for a password reset link.'}
              </p>
            ) : (
              <>
                <label>
                  Email address
                  <input
                    className={field}
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                {mode !== 'reset' && (
                  <>
                    <label>
                      Password
                      <input
                        className={field}
                        name="password"
                        type={visible ? 'text' : 'password'}
                        required
                        minLength={mode === 'register' ? 8 : 1}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      />
                      {mode === 'register' && (
                        <span className="mt-1 block text-xs font-normal text-muted">
                          Use at least 8 characters.
                        </span>
                      )}
                    </label>
                    {mode === 'register' && (
                      <label>
                        Confirm password
                        <input
                          className={field}
                          type={visible ? 'text' : 'password'}
                          autoComplete="new-password"
                          name="confirm"
                          required
                        />
                      </label>
                    )}
                    <div className="flex flex-wrap items-center justify-between">
                      <label className="flex items-center gap-2 font-normal">
                        <input
                          className="size-4 accent-lime"
                          type="checkbox"
                          checked={visible}
                          onChange={(e) => setVisible(e.target.checked)}
                        />
                        Show password
                      </label>
                      {mode === 'login' && (
                        <button type="button" className={link} onClick={() => switchMode('reset')}>
                          Forgot password?
                        </button>
                      )}
                    </div>
                  </>
                )}
              </>
            )}
            {error && (
              <p role="alert" className="text-rose-300">
                {error}
              </p>
            )}
            {(!sent || user) && (
              <button
                className="min-h-12 rounded-full bg-lime text-base font-bold text-night hover:bg-[#ddff99]"
                type="submit"
              >
                {busy
                  ? 'Please wait…'
                  : user
                    ? 'Log out'
                    : mode === 'reset'
                      ? 'Send reset link'
                      : title}
              </button>
            )}
            {!user && (
              <button
                className={link}
                type="button"
                onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
              >
                {mode === 'login' ? 'New to REVIVE? Register' : 'Back to log in'}
              </button>
            )}
          </fieldset>
        </form>
      </dialog>
    </>
  )
}
