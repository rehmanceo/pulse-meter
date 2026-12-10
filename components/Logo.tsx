import { WORDMARK_PATH } from './wordmark-path'

// Megatrix lockup (approved geometry). Colours follow the theme via --logo-ink / --logo-accent.
export default function Logo({ height = 28 }: { height?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="8 4 478 112"
      height={height}
      style={{ width: 'auto', display: 'block' }}
      role="img"
      aria-label="Megatrix"
    >
      <path d="M56,20 A48,48 0 0 0 56,116 Z" fill="var(--logo-ink)" />
      <path d="M64,4 A48,48 0 0 1 64,100 Z" fill="var(--logo-accent)" />
      <path transform="translate(133 90.5)" d={WORDMARK_PATH} fill="var(--logo-ink)" />
    </svg>
  )
}
