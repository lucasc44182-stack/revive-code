import Link from 'next/link'

export default function Brand({ href = '/' }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Revive home"
      className="inline-flex min-h-11 items-center gap-2.5"
    >
      <svg
        width="32"
        height="34"
        viewBox="0 0 32 34"
        fill="currentColor"
        aria-hidden="true"
        className="text-lime"
      >
        <path d="M1 4h15l-3 5H9l7 13 7-13h-4l-6 10-3-5L17 4h14L16 31 1 4Z" />
      </svg>
      <span className="font-athletic text-[32px] leading-none font-bold tracking-[.045em]">
        REVIVE
      </span>
    </Link>
  )
}
