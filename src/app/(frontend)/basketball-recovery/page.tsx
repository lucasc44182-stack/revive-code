import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Brand from '../Brand'
import InjuryGuide from './InjuryGuide'

export const metadata: Metadata = {
  title: 'Basketball Injury Recovery | REVIVE',
  description:
    'Explore common basketball injuries, what to do first, when to seek care, and how to return to play.',
}

export default function BasketballRecoveryPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-lime focus:p-3 focus:text-night"
      >
        Skip to content
      </a>
      <header className="border-b border-white/10">
        <div className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-7">
          <Brand />
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/85 hover:text-lime"
          >
            <span aria-hidden="true">←</span> Home
          </Link>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 pt-4 sm:px-7 sm:pt-6">
        <section
          aria-labelledby="page-title"
          className="relative isolate overflow-hidden rounded-2xl border border-white/12 bg-forest sm:rounded-3xl"
        >
          <Image
            src="/basketball-court.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 1152px) 1100px, 100vw"
            className="-z-20 object-cover object-[65%_58%] sm:object-[center_59%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-night from-5% via-night/90 via-43% to-night/20 sm:via-night/75"
          />
          <div className="max-w-[640px] px-5 py-10 sm:px-10 sm:py-14 lg:px-12">
            <h1
              id="page-title"
              className="font-display text-[clamp(2.65rem,7.1vw,5.35rem)] leading-[.98] font-bold tracking-[-.065em]"
            >
              Basketball injury <span className="block text-lime">recovery.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/90 sm:text-base">
              Find out how injuries happen, what to do first, and what a safe return to basketball
              can look like.
            </p>
            <a
              href="#injury-guide"
              className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-lime px-5 text-sm font-bold text-night transition-colors hover:bg-[#ebff9d]"
            >
              Find your injury <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <aside
          aria-labelledby="urgent-heading"
          className="mt-4 rounded-xl border border-[#e58e66]/35 bg-[#271b17] p-4 sm:mt-5 sm:flex sm:items-baseline sm:gap-5 sm:px-5"
        >
          <h2
            id="urgent-heading"
            className="shrink-0 font-display text-base font-bold text-[#ffbd9c]"
          >
            Get emergency help
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink/85 sm:mt-0">
            Call local emergency services for a seizure, repeated vomiting, a worsening headache, or
            trouble waking after a head hit. Seek emergency care for a visibly deformed, numb, or
            blue limb.{' '}
            <a
              href="https://www.cdc.gov/heads-up/signs-symptoms/index.html"
              className="underline underline-offset-4 hover:text-[#ffbd9c]"
            >
              CDC head injury signs
            </a>
            {' · '}
            <a
              href="https://www.nhs.uk/conditions/sprains-and-strains/"
              className="underline underline-offset-4 hover:text-[#ffbd9c]"
            >
              NHS limb injury signs
            </a>
          </p>
        </aside>

        <InjuryGuide />

        <section
          aria-labelledby="research-heading"
          className="mb-10 rounded-2xl border border-white/10 bg-forest/45 p-5 sm:p-7"
        >
          <h2 id="research-heading" className="font-display text-2xl font-bold tracking-tight">
            How basketball injuries happen
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/85">
            Ankle sprains were the most reported injury in both men’s and women’s programs in one
            U.S. college basketball study. Later NCAA surveillance also frequently recorded ankle
            sprains and concussions. On the court, injuries can come from awkward landings or cuts,
            contact with another player, a ball striking the fingers, or repeated jumping.
          </p>
          <ul
            aria-label="Basketball injury research sources"
            className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs leading-relaxed text-muted"
          >
            <li>
              <a
                className="underline underline-offset-4 hover:text-lime"
                href="https://pubmed.ncbi.nlm.nih.gov/27364907/"
              >
                NCAA study · 2009–2015
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4 hover:text-lime"
                href="https://pubmed.ncbi.nlm.nih.gov/34280288/"
              >
                NCAA men’s study · 2014–2019
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4 hover:text-lime"
                href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8293880/"
              >
                NCAA women’s study · 2014–2019
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4 hover:text-lime"
                href="https://www.healthychildren.org/English/healthy-living/sports/pages/Basketball-and-Volleyball.aspx"
              >
                American Academy of Pediatrics
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs leading-relaxed text-muted sm:px-7">
          <p>
            General education. A healthcare professional can diagnose an injury and advise on return
            to play.
          </p>
          <a
            href="https://www.pexels.com/photo/ball-on-an-empty-basketball-court-15476801/"
            className="underline underline-offset-4 hover:text-lime"
          >
            Court photo via Pexels
          </a>
        </div>
      </footer>
    </>
  )
}
