/** Ilustrasi petunjuk di pendaftaran. Label langkah dibaca dari teks di bawah gambar. */
export function MissionMapArt() {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#a6c4a9" d="M4 14L17 10L30 14L44 10V36L30 41L17 36L4 40Z" />
      <path fill="#68958a" d="M17 10L30 14V41L17 36Z" />
      <path fill="#f8e8bd" d="M4 27L17 22L30 26L44 21V25L30 30L17 26L4 31Z" />
      <path fill="#f8e8bd" d="M9 13L12 12L14 23L10 28L11 38L8 39L7 27L11 22Z" />
      <path fill="#ac4b40" d="M20 13a9 9 0 0 1 18 0c0 6-7 12-9 16c-2-4-9-10-9-16Z" />
      <circle cx="29" cy="13" r="3.6" fill="#fff0ce" />
    </svg>
  )
}

export function EvidenceCameraArt() {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
      <g transform="rotate(-6 24 25)">
        <path fill="#355565" d="M5 19Q5 15 9 15H14L17 10H29L32 15H39Q43 15 43 19V35Q43 40 38 40H10Q5 40 5 35Z" />
        <path fill="#719fa7" d="M5 20H43V32H5Z" />
        <circle cx="25" cy="26" r="10" fill="#e0ded0" />
        <circle cx="25" cy="26" r="7.2" fill="#273b4c" />
        <circle cx="25" cy="26" r="4.5" fill="#4e7280" />
        <circle cx="23" cy="24" r="1.8" fill="#c1e2db" />
        <rect x="34" y="17" width="6" height="3" rx="1" fill="#efc572" />
      </g>
      <path fill="#d69d43" d="M39 3Q40 8 44 8.5Q40 10 39 14Q38 10 34 8.5Q38 8 39 3Z" />
    </svg>
  )
}

export function RewardCupArt() {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M14 12H6C6 23 11 26 19 26M34 12H42C42 23 37 26 29 26"
        fill="none"
        stroke="#b78140"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path fill="#edbb65" d="M12 8H36L34 21Q33 29 26 31V35L31 37L31 39H17V37L22 35V31Q15 29 14 21Z" />
      <path fill="#d79749" d="M28 8H36L34 21Q33 29 26 31L24 29Q30 25 30 19Z" />
      <path fill="#fff1ca" d="M24 12.5L25.7 16.3L30 17L26.9 19.8L27.5 24L24 22L20.4 24L21 19.8L18 17L22.2 16.3Z" />
      <path fill="#397269" d="M16 36H32L35 41H13Z" />
    </svg>
  )
}
