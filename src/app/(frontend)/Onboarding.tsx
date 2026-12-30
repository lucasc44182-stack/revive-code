import { useEffect, useImperativeHandle, useRef, useState, type FormEvent, type Ref } from 'react'
import { parsePreferences, questions, starterHabits, trainingCues, type Preferences } from '@/lib/onboarding'

const actionClass = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-night hover:bg-[#ddff99] disabled:cursor-not-allowed disabled:bg-[#829653]'
const quietClass = 'inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-muted hover:text-ink'

export type OnboardingHandle = { open: () => void }

export default function Onboarding({ ref, uid }: { ref: Ref<OnboardingHandle>; uid?: string }) {
  const storageKey = uid ? 'revive-preferences:' + uid : 'revive-preferences'
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Partial<Record<keyof Preferences, string>>>({})
  const [preferences, setPreferences] = useState<Preferences | null>(null)
  const [showingPlan, setShowingPlan] = useState(false)
  const question = questions[step]
  const habit = preferences ? starterHabits[preferences.focus] : null
  const title = showingPlan ? 'Your starting plan.' : question.title

  useEffect(() => {
    if (dialog.current?.open) heading.current?.focus()
  }, [showingPlan, step])

  useImperativeHandle(ref, () => ({
    open() {
      let saved = preferences
      try {
        const stored = localStorage.getItem(storageKey)
        if (stored) saved = parsePreferences(JSON.parse(stored)) ?? saved
      } catch {
        // The questionnaire still works when browser storage is unavailable.
      }
      setPreferences(saved)
      setAnswers(saved ?? {})
      setStep(0)
      setShowingPlan(Boolean(saved))
      dialog.current?.showModal()
      heading.current?.focus()
    },
  }), [preferences, storageKey])

  function showPlan() {
    setAnswers(preferences ?? {})
    setShowingPlan(true)
  }

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!answers[question.key]) return
    if (step < questions.length - 1) {
      setStep(step + 1)
      return
    }

    const selected = parsePreferences(answers)
    if (!selected) return
    setPreferences(selected)
    setShowingPlan(true)
    try {
      localStorage.setItem(storageKey, JSON.stringify(selected))
    } catch {
      // Keep the result available for the current visit.
    }
  }

  function close() {
    dialog.current?.close()
  }

  return <dialog
    ref={dialog}
    aria-labelledby="onboarding-title"
    onClick={event => { if (event.target === event.currentTarget) close() }}
    className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-[525px] overflow-y-auto rounded-2xl border border-lime/20 bg-surface text-ink shadow-2xl backdrop:bg-black/80"
  >
    <div className="p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium tracking-[.16em] text-lime uppercase">REVIVE / {showingPlan ? 'Your plan' : 'Get started'}</p>
        <button type="button" aria-label="Close setup" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:border-lime">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      {!showingPlan && <div className="mt-3">
        <p className="mb-2 text-sm text-muted">Question {step + 1} of {questions.length}</p>
        <div aria-hidden="true" className="flex gap-1.5">{questions.map(({ key }, i) => <div key={key} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-lime' : 'bg-white/15'}`} />)}</div>
      </div>}
      <h2 ref={heading} id="onboarding-title" tabIndex={-1} className="mt-4 font-display text-[clamp(1.9rem,7vw,2.65rem)] leading-tight font-bold tracking-[-.045em] focus:outline-none">{title}</h2>
      {!showingPlan && <form onSubmit={next}>
        <fieldset className="mt-3">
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
          <button type="button" className={quietClass} onClick={() => { if (step) setStep(step - 1); else if (preferences) showPlan(); else close() }}>{step ? '← Back' : preferences ? 'Cancel edits' : 'Finish later'}</button>
          <button type="submit" disabled={!answers[question.key]} className={actionClass}>{step === questions.length - 1 ? 'See my starting plan →' : 'Continue →'}</button>
        </div>
      </form>}
      {showingPlan && preferences && habit && <>
        <p className="mt-2 text-sm leading-relaxed text-muted">Here’s one habit you can try this week based on your answers.</p>
        <div className="mt-5 rounded-xl border border-lime/25 bg-forest p-4">
          <p className="font-mono text-xs tracking-wider text-lime uppercase">Your first habit</p>
          <h3 className="mt-2 font-display text-xl font-bold">{habit.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink">{habit.detail}</p>
          <p className="mt-3 border-t border-white/15 pt-3 text-sm leading-relaxed text-muted">{trainingCues[preferences.goal][preferences.frequency]}</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button type="button" className={actionClass} onClick={close}>Back to REVIVE</button>
          <button type="button" className={quietClass} onClick={() => { setStep(0); setShowingPlan(false) }}>Edit answers</button>
        </div>
      </>}
    </div>
  </dialog>
}
