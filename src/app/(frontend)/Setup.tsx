import { useState, useRef, useEffect } from 'react'
import { questions, type Profile } from '@/lib/profile'
import BodyMap from './BodyMap'

export default function Setup({
  initial,
  close,
  save,
  preview,
  busy,
  error,
}: {
  initial: Profile
  close: () => void
  preview: (p: Profile) => void
  save: (p: Profile, include: boolean) => void
  busy: boolean
  error: string
}) {
  const [p, set] = useState(initial)
  const [step, go] = useState(0)
  const [include, consent] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const q = questions[step]
  const review = step === questions.length + 1
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  useEffect(() => {
    heading.current?.focus()
    dialog.current?.scrollTo(0, 0)
  }, [step])
  function choose(val: string) {
    const next = { ...p, [q.key]: val }
    if (q.key === 'exercise' && val !== '' && Number(val) < Number(p.lifting)) next.lifting = ''
    set(next)
  }
  function skip() {
    if (q) choose('')
    else set({ ...p, injuries: [] })
    go(step + 1)
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="setup-title"
      onCancel={(e) => {
        e.preventDefault()
        if (!busy) close()
      }}
      className="fixed inset-0 m-auto max-h-[95dvh] w-[calc(100%-1rem)] max-w-lg overflow-auto rounded-3xl border border-white/15 bg-[#101813] text-ink shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs tracking-widest text-lime">
            REVIVE / {review ? 'REVIEW' : String(step + 1).padStart(2, '0') + ' OF 07'}
          </span>
          <button
            disabled={busy}
            className="min-h-10 text-sm text-ink/80 hover:text-lime"
            onClick={close}
          >
            {initial === p && step === 0 ? 'Skip setup' : 'Exit without saving'} ×
          </button>
        </div>
        <div aria-hidden className="flex gap-1">
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              className={'h-1 flex-1 rounded-full ' + (i <= step ? 'bg-lime' : 'bg-white/10')}
            />
          ))}
        </div>
        <div key={step} className="profile-enter">
          <h2
            tabIndex={-1}
            ref={heading}
            id="setup-title"
            className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight outline-none"
          >
            {review ? 'Your profile, your choice' : (q?.title ?? 'Any injuries to keep in mind?')}
          </h2>
          <p className="mt-2 mb-5 text-sm leading-relaxed text-ink/70">
            {review
              ? 'Save your answers to your private REVIVE profile in Firebase to access them across devices. Edit or delete them from your dashboard.'
              : q
                ? step === 0
                  ? 'Seven optional questions, about a minute. Nothing saves until you confirm.'
                  : step >= 4
                    ? 'Optional. These details stay in this session unless you choose to sync them.'
                    : 'Choose one or skip this question.'
                : 'Choose a point, then select an area or injury. You can also search directly. Skip if none apply.'}
          </p>
          {review ? (
            <>
              <dl className="divide-y divide-white/10">
                {questions.map(({ key }, i) => (
                  <div key={key} className="flex justify-between gap-3 py-2 text-sm">
                    <dt className="text-muted">
                      {['Goal', 'Activity', 'Exercise days', 'Lifting days', 'Rest', 'Health'][i]}
                    </dt>
                    <dd className="text-right">{p[key] || 'Skipped'}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3 py-2 text-sm">
                  <dt className="text-muted">Injuries</dt>
                  <dd className="text-right">{p.injuries.join(', ') || 'None selected'}</dd>
                </div>
              </dl>
              {(p.sleep || p.health || p.injuries.length > 0) && (
                <label className="mt-4 flex gap-3 rounded-xl bg-white/5 p-4 text-sm">
                  <input
                    type="checkbox"
                    checked={include}
                    onChange={(e) => consent(e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 accent-lime"
                  />
                  <span>
                    I'm 18 or older and want to sync rest, health and injury answers too.{' '}
                    <span className="mt-1 block text-ink/70">
                      Leave unchecked to keep these in this session only and clear any previously
                      synced health answers.
                    </span>
                  </span>
                </label>
              )}
              <p className="mt-3 text-xs text-ink/70">
                Under 18? Review with a parent or guardian. You can use your dashboard without
                saving.
              </p>
            </>
          ) : q ? (
            <div className={step === 2 || step === 3 ? 'grid grid-cols-4 gap-2' : 'grid gap-2'}>
              {q.choices
                .filter(
                  (v) => q.key !== 'lifting' || !p.exercise || Number(v) <= Number(p.exercise),
                )
                .map((val) => (
                  <button
                    key={val}
                    aria-pressed={p[q.key] === val}
                    onClick={() => choose(val)}
                    className="flex min-h-13 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-semibold hover:border-lime/50 aria-pressed:border-lime aria-pressed:bg-lime/10 aria-pressed:text-lime"
                  >
                    {val}
                    <span aria-hidden>{p[q.key] === val ? '✓' : ''}</span>
                  </button>
                ))}
            </div>
          ) : (
            <BodyMap selected={p.injuries} change={(injuries) => set({ ...p, injuries })} />
          )}
        </div>
        {review && (
          <button
            className="mt-4 min-h-10 text-sm font-semibold text-lime hover:underline"
            disabled={busy}
            onClick={() => preview(p)}
          >
            Use for this session without saving →
          </button>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm text-rose-300">
            {error}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          {step > 0 && (
            <button disabled={busy} onClick={() => go(step - 1)} className="min-h-11 text-sm">
              ← Back
            </button>
          )}
          {!review && (
            <button onClick={skip} className="min-h-11 text-sm text-ink/70">
              Skip
            </button>
          )}
          <button
            disabled={busy || !!(q && !p[q.key])}
            onClick={() => (review ? save(p, include) : go(step + 1))}
            className="min-h-12 rounded-full bg-lime px-5 text-sm font-bold text-night hover:bg-[#ddff99] disabled:opacity-40"
          >
            {busy ? 'Saving…' : review ? 'Save profile' : q ? 'Continue →' : 'Review →'}
          </button>
        </div>
      </div>
    </dialog>
  )
}
