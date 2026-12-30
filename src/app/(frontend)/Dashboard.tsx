'use client'
import { useEffect, useState } from 'react'
import { onSnapshot, setDoc, deleteDoc } from 'firebase/firestore'
import { profileRef } from '@/lib/storage'
import { blank, tips, type Profile } from '@/lib/profile'
import Setup from './Setup'

export default function Dashboard({ uid, welcome }: { uid: string; welcome: boolean }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Partial<Profile> | null>(null)
  const [open, show] = useState(welcome)
  const [ready, loaded] = useState(false)
  const [error, fail] = useState('')
  const [busy, wait] = useState(false)
  const [confirm, ask] = useState(false)
  const [notice, tell] = useState('')
  const [retry, refresh] = useState(0)
  useEffect(
    () =>
      onSnapshot(
        profileRef(uid),
        (snap) => {
          if (snap.metadata.hasPendingWrites) return
          setProfile(snap.exists() ? (snap.data() as Profile) : null)
          if (!snap.exists()) setSession(null)
          loaded(true)
        },
        () => {
          fail('We could not load your profile. Check your connection and retry.')
          loaded(false)
        },
      ),
    [uid, retry],
  )
  const p = session ? { ...(profile ?? blank), ...session } : (profile ?? blank)
  const synced = profile && (profile.health || profile.sleep || profile.injuries.length > 0)
  async function save(draft: Profile, include: boolean) {
    wait(true)
    fail('')
    try {
      const data = include ? draft : { ...draft, sleep: '', health: '', injuries: [] }
      await setDoc(profileRef(uid), data)
      setProfile(data)
      setSession(
        !include && (draft.health || draft.sleep || draft.injuries.length)
          ? { sleep: draft.sleep, health: draft.health, injuries: draft.injuries }
          : null,
      )
      tell('Profile saved.')
      show(false)
    } catch {
      fail('Could not save your profile. Check your connection and try again.')
    } finally {
      wait(false)
    }
  }
  async function remove() {
    wait(true)
    fail('')
    try {
      await deleteDoc(profileRef(uid))
      try {
        localStorage.removeItem('revive-preferences:' + uid)
      } catch {}
      setSession(null)
      setProfile(null)
      ask(false)
      tell('Profile deleted. Your login is still active.')
    } catch {
      fail('Unable to delete. Please try again.')
    } finally {
      wait(false)
    }
  }
  return (
    <section id="dashboard" className="mx-auto max-w-6xl px-5 py-10 sm:px-10 sm:py-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[.2em] text-lime">REVIVE / DASHBOARD</p>
          <h1 className="font-display text-4xl font-bold tracking-[-.055em] sm:text-6xl">
            Your recovery<span className="text-lime">.</span>
          </h1>
        </div>
        <button
          disabled={!ready || busy}
          className="min-h-12 rounded-full bg-lime px-6 text-sm font-bold text-night hover:bg-[#ddff99] disabled:opacity-60"
          onClick={() => {
            fail('')
            ask(false)
            tell('')
            show(true)
          }}
        >
          {!ready
            ? 'Loading profile…'
            : profile || session
              ? 'Edit profile'
              : 'Start optional setup'}{' '}
          ↗
        </button>
      </div>
      {!open && error && (
        <p role="alert" className="mb-4 text-rose-300">
          {error}{' '}
          {!ready && (
            <button
              className="underline"
              onClick={() => {
                fail('')
                refresh(retry + 1)
              }}
            >
              Retry
            </button>
          )}
        </p>
      )}
      <p role="status" className="text-sm text-lime">
        {notice}
      </p>
      <div className="relative isolate mt-4 overflow-hidden rounded-3xl border border-white/15 bg-forest p-6 sm:p-10">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0d1c16_20%,#0d1c16bb_60%,#0d1c1633),url('/revive-athlete.webp')] bg-cover bg-[center_30%]" />
        <p className="font-mono text-xs tracking-widest text-lime uppercase">
          {p.activity || 'Your week'}
        </p>
        <h2 className="mt-3 max-w-md font-display text-3xl font-bold tracking-tight sm:text-5xl">
          {p.goal || 'Build your routine'}
        </h2>
        <div className="mt-10 flex gap-8 sm:gap-16">
          {[
            [p.exercise, 'Exercise days'],
            [p.lifting, 'Lifting days'],
            [p.exercise !== '' ? String(7 - Number(p.exercise)) : '', 'Days off'],
          ].map(([n, t]) => (
            <div key={t}>
              <p className="font-display text-4xl font-semibold">{n || '—'}</p>
              <p className="mt-1 text-xs text-ink/80 sm:text-sm">{t}</p>
            </div>
          ))}
        </div>
      </div>
      <h2 className="mt-10 mb-4 font-display text-2xl font-bold">Small steps for this week</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {tips(p).map(([name, tip], i) => (
          <article key={i} className="rounded-2xl border border-white/10 bg-surface p-6">
            <span className="font-mono text-xs text-lime">0{i + 1} /</span>
            <h3 className="mt-5 mb-2 text-lg font-bold">{name}</h3>
            <p className="text-sm leading-relaxed text-ink/75">{tip}</p>
          </article>
        ))}
      </div>
      {(p.health || p.sleep || p.injuries.length > 0) && (
        <div className="mt-5 rounded-2xl border border-white/15 p-5">
          <h2 className="font-bold">Recovery notes</h2>
          <p className="mt-2 text-sm">
            {[p.sleep, p.health, ...p.injuries].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-3 text-xs text-muted">
            {session
              ? 'Only in this session. These notes clear on refresh or logout.'
              : synced
                ? 'Saved to your private profile.'
                : ''}{' '}
            These suggestions do not diagnose injuries or clear you for exercise.
          </p>
        </div>
      )}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
        <a href="/basketball-recovery" className="text-lime">
          Basketball recovery guide ↗
        </a>
        {profile && !confirm && (
          <button className="min-h-11 text-muted hover:text-ink" onClick={() => ask(true)}>
            Delete profile
          </button>
        )}
        {confirm && (
          <div className="rounded-xl border border-rose-200/20 p-4">
            <p>Delete your answers on all devices? This keeps your login and cannot be undone.</p>
            <div className="mt-3 flex gap-6">
              <button disabled={busy} onClick={() => ask(false)}>
                Cancel
              </button>
              <button className="text-rose-300" disabled={busy} onClick={remove}>
                Delete my profile
              </button>
            </div>
          </div>
        )}
      </div>
      {open && (
        <Setup
          initial={p}
          close={() => {
            show(false)
            if (ready) fail('')
          }}
          preview={(draft) => {
            setSession(draft)
            tell('Session preview. Saved answers are unchanged. Refresh or log out to clear it.')
            show(false)
          }}
          save={save}
          busy={busy}
          error={error}
        />
      )}
    </section>
  )
}
