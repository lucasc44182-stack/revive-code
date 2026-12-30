import { useState } from 'react'

const front = [
  ['Head', 50, 7],
  ['Shoulder', 67, 20],
  ['Chest', 49, 25],
  ['Elbow', 26, 35],
  ['Wrist', 80, 47],
  ['Hip', 40, 46],
  ['Thigh', 60, 57],
  ['Knee', 40, 70],
  ['Shin', 60, 80],
  ['Ankle', 40, 91],
  ['Foot', 61, 97],
] as const
const rear = [
  ['Neck', 50, 15],
  ['Shoulder', 32, 21],
  ['Upper back', 50, 26],
  ['Elbow', 75, 35],
  ['Lower back', 50, 39],
  ['Wrist', 20, 47],
  ['Hip', 61, 48],
  ['Hamstring', 40, 58],
  ['Knee', 60, 70],
  ['Calf', 40, 79],
  ['Ankle', 60, 91],
  ['Foot', 39, 97],
] as const
const issues: Record<string, string[]> = {
  Head: ['Concussion'],
  Neck: ['Neck strain'],
  Shoulder: ['Rotator cuff injury', 'Shoulder dislocation'],
  Chest: ['Chest strain'],
  Elbow: ['Tennis elbow'],
  Wrist: ['Wrist sprain', 'Hand injury'],
  Hip: ['Hip flexor strain', 'Groin strain'],
  Thigh: ['Quad strain'],
  Knee: ['ACL injury', 'Meniscus injury', 'Patellar tendon pain'],
  Shin: ['Shin splints'],
  Ankle: ['Ankle sprain', 'Achilles tendon injury'],
  Foot: ['Plantar fasciitis'],
  'Upper back': ['Upper back strain'],
  'Lower back': ['Lower back strain'],
  Hamstring: ['Hamstring strain'],
  Calf: ['Calf strain'],
}
export default function BodyMap({
  selected,
  change,
}: {
  selected: string[]
  change: (items: string[]) => void
}) {
  const [back, setBack] = useState(false)
  const [query, setQuery] = useState('')
  const [area, setArea] = useState('')
  const toggle = (item: string) =>
    change(selected.includes(item) ? selected.filter((x) => x !== item) : [...selected, item])
  const results = Object.entries(issues).flatMap(([part, items]) =>
    [part, ...items].filter((item) =>
      query
        ? (part + ' ' + item).toLowerCase().includes(query.trim().toLowerCase())
        : !area || part === area,
    ),
  )
  return (
    <>
      <div className="grid grid-cols-[37%_1fr] gap-3">
        <div>
          <div className="flex rounded-full bg-night p-1">
            {['Front', 'Back'].map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={back === !!i}
                onClick={() => {
                  setBack(!!i)
                  setArea('')
                }}
                className="flex-1 rounded-full py-2 text-xs font-semibold aria-pressed:bg-lime aria-pressed:text-night"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="relative mx-auto mt-2 h-64 w-full max-w-36">
            <svg
              viewBox="0 0 100 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-full w-full text-[#91b09f]"
              fill="#274038"
              stroke="currentColor"
              strokeWidth=".8"
            >
              <path d="M50 4C37 4 41 24 45 25L44 31 31 36Q25 38 24 51L21 70Q16 84 17 94L13 105 17 111 22 104 23 95 31 72 36 55 39 71 34 90Q29 103 36 132L36 143Q32 152 38 182L33 194Q33 198 44 196L44 180 46 150 45 137 50 109 55 137 54 150 56 180 56 196Q67 198 67 194L62 182Q68 152 64 143L64 132Q71 103 66 90L61 71 64 55 69 72 77 95 78 104 83 111 87 105 83 94Q84 84 79 70L76 51Q75 38 69 36L56 31 55 25C59 24 63 4 50 4Z" />
              <path
                d={
                  back
                    ? 'M31 38Q50 60 69 38M50 32V82M34 96Q44 103 50 96Q56 103 66 96M37 143L45 141M55 141L63 143'
                    : 'M35 41Q50 49 65 41M36 56Q50 61 64 56M50 46V79M35 90L50 102 65 90M36 137Q40 145 45 137M55 137Q60 145 64 137'
                }
                fill="none"
                opacity=".6"
              />
            </svg>
            {(back ? rear : front).map(([name, x, y]) => (
              <button
                type="button"
                key={name}
                title={name}
                aria-label={'Show ' + name + ' injuries'}
                aria-pressed={area === name}
                style={{ left: x + '%', top: y + '%' }}
                className="absolute grid size-6 -translate-1/2 place-items-center rounded-full hover:bg-lime/30"
                onClick={() => {
                  setArea(area === name ? '' : name)
                  setQuery('')
                }}
              >
                <span
                  className={
                    'size-2.5 rounded-full border border-night ring-2 ring-lime/30 ' +
                    (area === name || [name, ...issues[name]].some((v) => selected.includes(v))
                      ? 'bg-lime ring-lime'
                      : 'bg-white')
                  }
                />
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <input
            type="search"
            aria-label="Search injuries or areas"
            placeholder="Search injuries"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setArea('')
            }}
            className="w-full rounded-xl border border-white/20 bg-night p-3 text-sm"
          />
          <div className="my-2 flex justify-between text-xs text-muted">
            {area || 'All areas'}
            {area && (
              <button className="text-lime" onClick={() => setArea('')}>
                Show all
              </button>
            )}
          </div>
          <div
            key={area + query}
            className="grid max-h-56 gap-1.5 overflow-auto overscroll-contain pr-1"
          >
            {!results.length && (
              <p className="text-sm text-muted">Try an area like knee or ankle.</p>
            )}
            {results.map((item) => (
              <button
                key={item}
                aria-pressed={selected.includes(item)}
                disabled={selected.length >= 6 && !selected.includes(item)}
                onClick={() => toggle(item)}
                className="min-h-10 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-sm hover:border-lime aria-pressed:border-lime aria-pressed:text-lime disabled:opacity-40"
              >
                {selected.includes(item) ? '✓ ' : ''}
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {selected.length === 0 ? (
          <span className="text-xs text-muted">No selection · Choose up to six</span>
        ) : (
          selected.map((x) => (
            <button
              key={x}
              aria-label={'Remove ' + x}
              className="rounded-full bg-lime/10 px-3 py-2 text-xs text-lime"
              onClick={() => toggle(x)}
            >
              {x} ×
            </button>
          ))
        )}
      </div>
    </>
  )
}
