'use client'

import { useState } from 'react'
import { injuries } from './injuries'

type Injury = (typeof injuries)[number]

const sections = [
  { title: 'What to do first', field: 'firstSteps' },
  { title: 'When to get medical care', field: 'seekCare' },
  { title: 'How recovery typically progresses', field: 'recovery' },
  { title: 'Getting back on court', field: 'returnToPlay' },
] as const

export default function InjuryGuide() {
  const [injury, setInjury] = useState<Injury>(injuries[0])

  return (
    <section
      id="injury-guide"
      aria-labelledby="guide-heading"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <div className="mb-6">
        <h2
          id="guide-heading"
          className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Choose an injury
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Pick the injury you want to learn about. If you’re unsure what happened, an assessment can
          help you get the right treatment.
        </p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(250px,0.85fr)_minmax(0,2fr)] lg:gap-7">
        <fieldset className="grid min-w-0 grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-1">
          <legend className="sr-only">Basketball injury</legend>
          {injuries.map((option) => (
            <label key={option.id} className="relative block cursor-pointer">
              <input
                type="radio"
                name="basketball-injury"
                value={option.id}
                checked={injury.id === option.id}
                onChange={() => setInjury(option)}
                aria-controls="injury-details"
                className="peer sr-only"
              />
              <span className="flex h-full min-h-[74px] items-start gap-2.5 rounded-xl border border-white/12 bg-surface p-3 transition-colors peer-checked:border-lime/70 peer-checked:bg-forest peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime hover:border-lime/40 sm:gap-3 sm:p-4">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full border ${injury.id === option.id ? 'border-lime' : 'border-muted'}`}
                >
                  {injury.id === option.id && <span className="size-2 rounded-full bg-lime" />}
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink sm:text-base">
                    {option.name}
                  </span>
                  <span className="mt-1 block text-xs leading-4 text-muted sm:text-sm sm:leading-5">
                    {option.trigger}
                  </span>
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        <p role="status" className="sr-only">
          {injury.name} recovery guide selected.
        </p>
        <article
          id="injury-details"
          aria-labelledby="injury-title"
          className="min-w-0 rounded-2xl border border-white/12 bg-surface"
        >
          <header className="rounded-t-2xl border-b border-white/10 bg-linear-to-br from-forest to-surface p-5 sm:p-7">
            <h3
              id="injury-title"
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {injury.name}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/85 sm:text-base">
              {injury.mechanism}
            </p>
          </header>

          <div className="grid divide-y divide-white/10 px-5 sm:grid-cols-2 sm:gap-x-7 sm:divide-y-0 sm:px-7">
            {sections.map(({ title, field }) => (
              <section
                key={field}
                className="py-5 sm:[&:nth-child(n+3)]:border-t sm:[&:nth-child(n+3)]:border-white/10"
              >
                <h4
                  className={`font-display text-lg font-bold ${field === 'seekCare' ? 'text-[#ffbd9c]' : 'text-lime'}`}
                >
                  {title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/85">{injury[field]}</p>
              </section>
            ))}
          </div>

          <footer className="border-t border-white/10 px-5 py-4 sm:px-7">
            <ul
              aria-label="Sources for this injury"
              className="flex flex-wrap gap-x-4 gap-y-2 text-xs leading-relaxed"
            >
              {injury.sources.map((source) => (
                <li key={source.href}>
                  <a
                    className="text-muted underline underline-offset-4 hover:text-lime"
                    href={source.href}
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </footer>
        </article>
      </div>
    </section>
  )
}
