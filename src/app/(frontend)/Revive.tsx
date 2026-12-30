'use client'

import Image from 'next/image'
import Link from 'next/link'
import Dashboard from "./Dashboard"
import Account from './Account'
import type { User } from 'firebase/auth'
import Brand from './Brand'
import Onboarding, { type OnboardingHandle } from './Onboarding'
import { useRef, useState, useCallback } from 'react'
import dynamic from 'next/dynamic'

const EnergyOrb = dynamic(() => import('./EnergyOrb'), {
  ssr: false,
  loading: () => <Image src="/revive-orb.webp" width={1024} height={1024} alt="" className="size-full object-contain [mask-image:radial-gradient(circle,#000_52%,transparent_70%)]" />,
})

const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  pulse: 'M2 12h5l3-7 4 14 3-7h5',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  chart: 'M3 3v17h18M7 15l4-4 4 2 5-6',
  leaf: 'M20 4c-9 0-14 3-14 9a5 5 0 0 0 5 5c6 0 9-5 9-14ZM4 20l9-9',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6',
  chevron: 'm9 5 7 7-7 7',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
}

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

const links = [
  ['Features', '#features'],
  ['How It Works', '#how-it-works'],
  ['About', '#about'],
  ['Basketball Recovery', '/basketball-recovery'],
]
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-lime py-1.5 pr-2 pl-5 text-sm font-bold text-night uppercase transition-colors hover:bg-[#ebff9d]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-night/30 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-lime/60 hover:text-lime'
const frame = 'mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 2xl:px-12'
const eyebrow = 'font-mono text-xs font-medium tracking-[.18em] uppercase text-lime'

function CtaArrow() {
  return <span className="grid size-8 shrink-0 place-items-center rounded-full bg-night text-lime"><Icon name="chevron" size={17} /></span>
}

function Header({ start, user, onChange }: { start: () => void; user: User | null; onChange: (user: User | null, signup: boolean) => void }) {
  const navigation = user ? [["Dashboard", "#dashboard"],["Basketball Recovery", "/basketball-recovery"]] : links
  const [menu, setMenu] = useState(false)
  return <header className="sticky top-0 z-30 rounded-t-[inherit] bg-night/90 backdrop-blur-lg">
    <div className={`${frame} relative flex h-[68px] items-center justify-between gap-2 sm:h-[76px]`}>
      <Brand href="#top" />
      <nav aria-label="Main navigation" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 xl:flex xl:gap-10">
        {navigation.map(([label, href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-lime">{label}</Link>)}
      </nav>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <Account user={user} onChange={onChange} />
        {!user && <button type="button" onClick={start} className={`${primary} max-sm:hidden min-h-11 gap-2 pl-3 whitespace-nowrap sm:pl-5`}>Get Started <CtaArrow /></button>}
        <button type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-md border border-white/15 xl:hidden"><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
    </div>
    <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menu} className={`${frame} border-t border-white/10 py-2 xl:hidden`} onKeyDown={event => { if (event.key === 'Escape') { setMenu(false); event.currentTarget.parentElement?.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus() } }}>
      {navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center rounded-md px-2 text-sm text-muted hover:bg-surface hover:text-ink">{label}</Link>)}
    </nav>
  </header>
}

const imageUrl = (name: string) => `/revive-${name}.webp`

function CampaignImage({ name, className, priority = false }: { name: string; className: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return !failed && <Image width={priority ? 1280 : 640} height={priority ? 960 : 640} sizes={priority ? "(min-width: 1024px) 65vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} src={imageUrl(name)} alt="" fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={className} />
}

const demoMetrics = [
  { label: 'Recovery score', value: '86', note: '+8 vs. last week' },
  { label: 'Sleep duration', value: '7.8', unit: 'HRS', note: 'Last night' },
  { label: 'Check-in streak', value: '14', unit: 'DAYS', note: 'Days in a row' },
]

function HeroMetrics() {
  return <>
    <div className="absolute top-[16%] right-0 z-10 hidden w-[134px] lg:block xl:w-[150px]">
      <p className="mb-4 text-xs font-semibold tracking-[.15em] text-lime uppercase">Sample stats</p>
      <dl className="divide-y divide-white/15">
        {demoMetrics.map(({ label, value, unit, note }) => <div key={label} className="py-3 first:pt-0 xl:py-4">
          <dt className="text-sm font-medium uppercase">{label}</dt>
          <dd><p className="mt-0.5 font-athletic text-[41px] leading-none font-semibold tracking-wide text-lime">{value}{unit && <span className="ml-1 font-sans text-xs tracking-normal text-ink">{unit}</span>}</p><p className="mt-1 text-sm text-[#b3b9b1]">{note}</p></dd>
        </div>)}
      </dl>
    </div>
    <div className="absolute right-0 bottom-3 z-10 w-[147px] rounded-xl border border-white/15 bg-[#171e17]/85 px-3 py-2.5 backdrop-blur-sm min-[420px]:bottom-4 sm:right-[7%] sm:bottom-[9%] sm:w-[183px] sm:px-4 sm:py-3 lg:right-[17%] lg:bottom-[9%] lg:w-[195px]">
      <p className="text-xs font-semibold uppercase tracking-wide">Heart rate <span className="ml-1 text-muted">· Demo</span></p>
      <p className="mt-0.5 font-athletic text-4xl leading-none font-semibold text-lime">128 <span className="font-sans text-xs font-medium text-ink">BPM</span></p>
      <svg viewBox="0 0 150 30" fill="none" aria-hidden="true" className="my-1.5 w-full"><path d="M1 20c15-16 24 12 39 4s16-12 27-11 14 4 22-6 13 5 19 16 12 4 20-4 14-5 21 1" stroke="currentColor" strokeWidth="1.7" className="text-lime" /></svg>
      <p className="flex items-center gap-2 text-sm text-ink"><span className="size-1.5 rounded-full bg-lime" /> Workout sample</p>
    </div>
  </>
}

function OrbDisplay() {
  return <div className="relative aspect-square w-full select-none" aria-label="Emerald recovery energy orb" role="img">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#23471a_0%,#10291a_33%,transparent_68%)] opacity-55" />
    <svg viewBox="0 0 600 600" className="pointer-events-none absolute inset-0 h-full w-full text-[#456548]" fill="none" aria-hidden="true">
      <circle cx="300" cy="300" r="239" stroke="currentColor" strokeOpacity=".29" strokeDasharray="2 6" />
      <circle cx="300" cy="300" r="218" stroke="currentColor" strokeOpacity=".32" />
      <path d="M300 43v23m0 468v23M43 300h25m464 0h25M110 110l9 9m362 362 9 9m0-380-9 9M119 481l-9 9" stroke="currentColor" strokeOpacity=".7" />
      <path d="M64 126V84h42m389 0h42v42M64 474v42h42m389 0h42v-42" stroke="currentColor" strokeOpacity=".65" />
      <path d="M132 442h-28l-23 24H61M477 171h32l19-22h21" stroke="currentColor" strokeOpacity=".8" />
      <circle cx="132" cy="442" r="2.4" fill="#c5ff45" /><circle cx="477" cy="171" r="2.4" fill="#c5ff45" />
      <g fill="#c5ff45" opacity=".6"><circle cx="148" cy="128" r="1.3"/><circle cx="422" cy="101" r="1"/><circle cx="496" cy="253" r="1.3"/><circle cx="518" cy="384" r="1.4"/><circle cx="167" cy="479" r="1.6"/><circle cx="85" cy="344" r="1"/><circle cx="383" cy="491" r="1.4"/></g>
    </svg>
    <div className="absolute top-1/2 left-1/2 aspect-square w-[88%] -translate-1/2"><EnergyOrb /></div>
  </div>
}

const pillars = [
  { icon: 'pulse', label: 'Recovery insights', title: ['Know when', 'to push.'], description: 'Connect rest and training.', image: 'recovery' },
  { icon: 'leaf', label: 'Nutrition habits', title: ['Fuel your', 'next move.'], description: 'Build better fueling habits.', image: 'nutrition' },
  { icon: 'chart', label: 'Track progress', title: ['See how far', 'you’ve come.'], description: 'Spot your progress over time.', image: 'progress' },
] as const

function FeatureCard({ pillar }: { pillar: (typeof pillars)[number] }) {
  const { icon, label, title, description, image } = pillar
  return <article className="relative isolate flex min-h-[205px] min-w-0 flex-col justify-center overflow-hidden rounded-2xl border-2 border-[#434b3d] bg-[#20291a] p-5 lg:min-h-[212px] lg:p-6">
    <CampaignImage name={image} className="absolute inset-y-0 right-0 -z-20 h-full w-[85%] object-cover object-right" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#191f16_2%,#191f16fa_29%,#161d12b5_53%,#11180d24_84%)]" />
    <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-lime uppercase"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-night"><Icon name={icon} size={17} /></span>{label}</p>
    <h3 className="mt-3 font-display text-[25px] leading-[1.05] font-bold tracking-tight xl:text-[29px]">{title[0]}<br />{title[1]}</h3>
    <p className="mt-3 w-fit max-w-[72%] rounded-sm bg-[#191f16]/80 text-sm leading-5 text-ink">{description}</p>
  </article>
}

const steps = [
  { title: 'Check in with yourself', detail: 'Start with a simple snapshot of how you slept, how much energy you have and how sore you feel.', icon: 'pulse' },
  { title: 'Connect the dots', detail: 'Look at recovery, nutrition and training together to understand what might be helping or holding you back.', icon: 'chart' },
  { title: 'Plan your next move', detail: 'Take one practical step, whether that means making time to rest, adjusting your training or being more consistent with fueling.', icon: 'spark' },
] as const

export default function Revive() {
  const [user, setUser] = useState<User | null>(null)
  const [welcome,setWelcome] = useState(false)
  const change = useCallback((next: User|null,signup:boolean)=>{setUser(next);setWelcome(signup);window.scrollTo(0,0)},[])
  const onboarding = useRef<OnboardingHandle>(null)
  const [step, setStep] = useState(0)
  const start = () => onboarding.current?.open()
  const current = steps[step]

  return <>
    <a href="#main" className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:rounded-md focus:bg-lime focus:p-3 focus:text-night">Skip to content</a>
    <div id="top" className="bg-night">
    <Header start={start} user={user} onChange={change} />
    <main id="main">
      {user ? <Dashboard uid={user.uid} key={user.uid} welcome={welcome} /> : <>
      <section aria-labelledby="hero-heading" className={`${frame} pt-3 sm:pt-5`}>
        <div className="relative isolate grid min-h-[510px] place-items-center overflow-hidden rounded-2xl border border-white/12 bg-[radial-gradient(ellipse_at_center,#183021_0%,#0c1710_43%,#080b0a_80%)] px-4 py-16 sm:min-h-[590px] sm:rounded-3xl sm:px-8 lg:min-h-[630px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#78997b1c_1px,transparent_1px),linear-gradient(to_bottom,#78997b1c_1px,transparent_1px)] bg-size-[40px_40px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_76%)]" />
          <div className="absolute top-1/2 left-1/2 w-[140%] max-w-[720px] -translate-1/2 sm:w-full"><OrbDisplay /></div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#080b0ab8_0%,#080b0a66_39%,transparent_72%)]" />
          <div className="pointer-events-none relative z-10 flex w-full max-w-[880px] flex-col items-center text-center">
            <p className={`${eyebrow} mb-5 inline-flex items-center gap-2.5 rounded-full border border-lime/25 bg-night/80 px-3.5 py-2 sm:mb-7`}><span className="size-2 rounded-full bg-lime shadow-[0_0_12px_#c5ff4570]" /> AI-powered recovery</p>
            <h1 id="hero-heading" className="font-display text-[clamp(2.55rem,8.3vw,6.5rem)] leading-[.97] font-bold tracking-[-.075em] [text-shadow:0_2px_24px_#080b0a,0_1px_6px_#080b0a]"><span className="block">Train hard.</span><span className="mt-1.5 block text-lime">Recover smarter.</span></h1>
            <p className="mt-5 max-w-[410px] text-base leading-relaxed text-ink [text-shadow:0_1px_8px_#080b0a,0_1px_3px_#080b0a] sm:text-lg">Understand your recovery, build better habits and make every training session count.</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <button type="button" onClick={start} className={`${primary} pointer-events-auto sm:min-h-13`}>Get Started <CtaArrow /></button>
              <a href="#features" className={`${secondary} pointer-events-auto min-h-12 bg-night/90 sm:min-h-13`}>Explore Features <Icon name="down" size={15} /></a>
            </div>
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-5 left-6 hidden items-center gap-2 font-mono text-xs tracking-[.13em] text-muted sm:inline-flex"><span className="size-1.5 rounded-full bg-lime" /> SYSTEM ACTIVE</span>
          <span aria-hidden="true" className="pointer-events-none absolute right-6 bottom-5 hidden font-mono text-xs tracking-[.13em] text-muted sm:block"><span className="text-lime">FIG. 01</span> / ENERGY CORE</span>
        </div>
      </section>

      <section id="features" aria-label="REVIVE features" className={`${frame} relative z-10 mt-4 sm:mt-6`}>
        <div className="grid gap-3 md:grid-cols-3 xl:gap-4">
          {pillars.map(pillar => <FeatureCard key={pillar.label} pillar={pillar} />)}
        </div>
      </section>

      <section id="about" className={`${frame} grid items-center gap-5 pt-15 pb-10 sm:pt-19 md:grid-cols-[1.1fr_.9fr] md:gap-10`}>
        <div><p className={`${eyebrow} mb-5 flex items-center gap-3`}><span className="w-6 border-t border-lime" /> THE REVIVE PHILOSOPHY</p>
          <h2 className="max-w-[610px] font-athletic text-[clamp(3rem,6vw,6rem)] leading-[.91] font-bold uppercase">Recovery is part<br className="hidden sm:block" /> of <span className="text-lime">progress.</span></h2>
          <p className="mt-5 max-w-[460px] text-base leading-relaxed text-muted lg:text-lg">Training is only one part of getting stronger. Understanding your recovery habits can help you build a routine you can sustain and show up ready for what’s next.</p>
        </div>
        <div className="relative isolate aspect-[1.85] w-full overflow-hidden rounded-2xl border border-white/10 bg-forest"><CampaignImage name="athlete" className="absolute inset-0 size-full object-cover object-[center_23%]" /><div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-night/45 to-transparent" /></div>
      </section>

      <section id="how-it-works" className={`${frame} py-16 sm:py-24`}>
        <p className={`${eyebrow} mb-4`}>02 / HOW IT WORKS</p>
        <h2 className="font-athletic text-5xl leading-none font-bold uppercase sm:text-7xl">Build a smarter routine.</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-[.85fr_1.15fr]">
          <div className="grid gap-2" role="group" aria-label="Recovery routine steps">
            {steps.map(({ title }, i) => <button type="button" aria-pressed={step === i} aria-controls="step-detail" onClick={() => setStep(i)} key={title} className={`flex min-h-15 items-center gap-4 rounded-lg border px-4 text-left text-sm font-semibold transition-colors ${step === i ? 'border-lime/45 bg-forest text-ink' : 'border-white/10 text-muted hover:border-white/35 hover:text-ink'}`}><span className="font-mono text-xs text-lime">0{i + 1}</span>{title}<span className="ml-auto"><Icon name="arrow" size={17} /></span></button>)}
          </div>
          <div id="step-detail" aria-live="polite" className="rounded-xl border border-lime/15 bg-[radial-gradient(ellipse_at_top_right,#1b3320,#10251d_55%,#0e1913)] p-6 sm:p-8"><span className="text-lime"><Icon name={current.icon} size={29} /></span><h3 className="mt-5 font-display text-2xl font-bold">{current.title}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{current.detail}</p></div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-forest">
        <div className={`${frame} flex flex-wrap items-center justify-between gap-7 py-12`}>
          <div><p className={`${eyebrow} mb-3`}>YOUR NEXT MOVE</p><h2 className="font-display text-4xl font-bold tracking-[-.05em] sm:text-5xl">How recovered do you feel?</h2></div>
          <button type="button" onClick={start} className={primary}>Get Started <CtaArrow /></button>
        </div>
      </section>
      </>}
    </main>
    <footer className={`${frame} flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-muted`}><div className="text-ink"><Brand href="#top" /></div><p>© {new Date().getFullYear()} REVIVE</p></footer>
    </div>

    {!user && <Onboarding ref={onboarding} />}
  </>
}
