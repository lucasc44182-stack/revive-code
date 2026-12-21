import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { parsePreferences, questions, starterHabits, trainingCues, type MemberView, type Preferences } from '@/lib/onboarding'

const endpoint = '/api/revive-session'
const actionClass = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-night hover:bg-[#ddff99] disabled:cursor-not-allowed disabled:bg-[#829653]'
const quietClass = 'inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-muted hover:text-ink'
const inputClass = 'mt-1.5 min-h-12 w-full rounded-lg border border-white/20 bg-night px-3 text-base text-ink outline-lime placeholder:text-muted'
type Screen = 'loading' | 'signup' | 'login' | 'questions' | 'done'

export default function Onboarding({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const [screen, setScreen] = useState<Screen>('signup')
  const [member, setMember] = useState<MemberView | null>(null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Partial<Record<keyof Preferences, string>>>({})
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const question = questions[step]

  useEffect(() => {
    if (dialog.current?.open) heading.current?.focus()
  }, [dialog, screen, step])

  const enter = (nextMember: MemberView | null) => {
    setMember(nextMember)
    setAnswers(nextMember?.preferences ?? {})
    setStep(0)
    setScreen(nextMember?.preferences ? 'done' : nextMember ? 'questions' : 'signup')
  }

  async function checkSession() {
    setError('')
    setScreen('loading')
    try {
      const response = await fetch(endpoint, { cache: 'no-store' })
      if (!response.ok) throw new Error()
      enter((await response.json()).member ?? null)
    } catch {
      setScreen('signup')
      setError('We couldn’t check your session. You can still sign in or create an account.')
    }
  }

  async function send(data: Record<string, unknown>) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      if (!response.ok) {
        if (data.action === 'save' && response.status === 401) setScreen('login')
        setError(result.error ?? 'Something went wrong. Please try again.')
        return
      }
      enter(result.member ?? null)
      if (data.action === 'logout') setEmail('')
    } catch {
      setError('We couldn’t connect. Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  function submitAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    void send({ action: screen, email, firstName: form.get('firstName'), password: form.get('password') })
  }

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!answers[question.key]) return
    if (step < questions.length - 1) {
      setStep(step + 1)
      return
    }
    const preferences = parsePreferences(answers)
    if (preferences) void send({ action: 'save', preferences })
    else setError('Choose an answer to each question before saving.')
  }

  function close() {
    if (!busy) dialog.current?.close()
  }

  const preferences = member?.preferences
  const habit = preferences ? starterHabits[preferences.focus] : null
  const title = screen === 'loading' ? 'Checking your session…'
    : screen === 'signup' ? 'Create your account.'
    : screen === 'login' ? 'Welcome back.'
    : screen === 'questions' ? question.title
    : `Your starting plan, ${member?.firstName ?? 'athlete'}.`

  return <dialog
    ref={dialog}
    aria-labelledby="onboarding-title"
    onCancel={event => { if (busy) event.preventDefault() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}
    className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-[525px] overflow-y-auto rounded-2xl border border-lime/20 bg-surface text-ink shadow-2xl backdrop:bg-black/80"
    // Native dialogs are opened by the landing-page buttons; read the session on each open.
    onToggle={event => { if (event.newState === 'open' && !busy) void checkSession() }}
  >
    <div className="p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium tracking-[.16em] text-lime uppercase">REVIVE / {screen === 'done' ? 'Your profile' : 'Get started'}</p>
        <button type="button" aria-label="Close setup" disabled={busy} onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:border-lime">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      {screen === 'questions' && <div className="mt-3">
        <p className="mb-2 text-sm text-muted">Question {step + 1} of {questions.length}</p>
        <div aria-hidden="true" className="flex gap-1.5">{questions.map(({ key }, i) => <div key={key} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-lime' : 'bg-white/15'}`} />)}</div>
      </div>}
      <h2 ref={heading} id="onboarding-title" tabIndex={-1} className="mt-4 font-display text-[clamp(1.9rem,7vw,2.65rem)] leading-tight font-bold tracking-[-.045em] focus:outline-none">{title}</h2>
      {error && <p role="alert" className="mt-4 rounded-lg border border-[#dc937f]/35 bg-[#3b2420] px-3 py-2 text-sm text-[#ffcabd]">{error}</p>}
      {(screen === 'login' || screen === 'signup') && <>
        <p className="mt-2 text-sm leading-relaxed text-muted">{screen === 'signup' ? 'Start with your email, then answer three quick questions to find a recovery habit that fits your training.' : 'Sign in to pick up where you left off.'}</p>
        <form key={screen} onSubmit={submitAccount} className="mt-5 grid gap-4">
          {screen === 'signup' && <label className="text-sm font-medium">First name<input name="firstName" autoComplete="given-name" className={inputClass} required maxLength={60} /></label>}
          <label className="text-sm font-medium">Email address<input name="email" type="email" autoComplete="email" className={inputClass} required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label>
          <label className="text-sm font-medium">Password<input name="password" type="password" autoComplete={screen === 'signup' ? 'new-password' : 'current-password'} className={inputClass} required minLength={screen === 'signup' ? 12 : undefined} maxLength={128} aria-describedby={screen === 'signup' ? 'password-hint' : undefined} />{screen === 'signup' && <span id="password-hint" className="mt-1.5 block text-sm text-muted">Use at least 12 characters.</span>}</label>
          <button disabled={busy} type="submit" className={actionClass}>{busy ? 'Please wait…' : screen === 'signup' ? 'Create account →' : 'Sign in →'}</button>
        </form>
        <div className="mt-2 flex flex-wrap items-center gap-x-1 text-sm text-muted">
          <span>{screen === 'signup' ? 'Already have an account?' : 'New to REVIVE?'}</span>
          <button type="button" disabled={busy} onClick={() => { setError(''); setScreen(screen === 'signup' ? 'login' : 'signup') }} className={`${quietClass} text-lime`}>{screen === 'signup' ? 'Sign in' : 'Create an account'}</button>
        </div>
      </>}
      {screen === 'questions' && <form onSubmit={next}>
        <fieldset className="mt-3" disabled={busy}>
          <legend className="mb-4 text-sm text-muted">{question.description}</legend>
          <div className="grid gap-2">
            {question.options.map(option => <label key={option.value} className="relative cursor-pointer">
              <input type="radio" name={question.key} className="peer sr-only" checked={answers[question.key] === option.value} required onChange={() => setAnswers(previous => ({ ...previous, [question.key]: option.value }))} />
              <span className="flex min-h-[62px] items-center gap-3 rounded-xl border border-white/15 bg-night/40 p-3 peer-checked:border-lime peer-checked:bg-forest peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">
                <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full border ${answers[question.key] === option.value ? 'border-lime' : 'border-muted'}`}>{answers[question.key] === option.value && <span className="size-2 rounded-full bg-lime" />}</span>
                <span><span className="block text-sm font-semibold">{option.label}</span><span className="mt-0.5 block text-sm text-muted">{option.detail}</span></span>
              </span>
            </label>)}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <button type="button" disabled={busy} className={quietClass} onClick={() => { setError(''); if (step) setStep(step - 1); else if (member?.preferences) enter(member); else close() }}>{step ? '← Back' : member?.preferences ? 'Cancel edits' : 'Finish later'}</button>
          <button type="submit" disabled={busy || !answers[question.key]} className={actionClass}>{busy ? 'Saving…' : step === questions.length - 1 ? 'See my starting plan →' : 'Continue →'}</button>
        </div>
      </form>}
      {screen === 'done' && preferences && habit && <>
        <p className="mt-2 text-sm leading-relaxed text-muted">Your answers are saved. Here’s one habit you can try this week.</p>
        <div className="mt-5 rounded-xl border border-lime/25 bg-forest p-4">
          <p className="font-mono text-xs tracking-wider text-lime uppercase">Your first habit</p>
          <h3 className="mt-2 font-display text-xl font-bold">{habit.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink">{habit.detail}</p>
          <p className="mt-3 border-t border-white/15 pt-3 text-sm leading-relaxed text-muted">{trainingCues[preferences.goal][preferences.frequency]}</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button type="button" className={actionClass} onClick={close}>Back to REVIVE</button>
          <button type="button" className={quietClass} onClick={() => { setError(''); setStep(0); setScreen('questions') }}>Edit answers</button>
          <button type="button" className={quietClass} disabled={busy} onClick={() => void send({ action: 'logout' })}>Sign out</button>
        </div>
      </>}
    </div>
  </dialog>
}
