// One illustrated object per action. The adjacent UI supplies its accessible name.
const navy = 'var(--art-midnight)'
const ocean = 'var(--art-ocean)'
const sky = 'var(--art-sky)'
const aqua = 'var(--art-aqua)'
const forest = 'var(--art-forest)'
const mint = 'var(--art-mint)'
const leaf = 'var(--art-leaf)'
const mango = 'var(--art-mango)'
const lemon = 'var(--art-lemon)'
const cream = 'var(--art-cream)'
const coral = 'var(--art-coral)'

const drawings = {
  map: <>
    <path fill={forest} d="M3 16L14 11L29 15L44 9L45 34L31 42L16 37L4 42Z" />
    <path fill={mint} d="M4 14L15 9L28 13L42 8L43 32L30 39L16 34L4 39Z" />
    <path fill={leaf} d="M15 9L28 13L30 39L16 34Z" />
    <path fill={cream} d="M4 24L15 18L29 23L42.4 16V20L29.4 27L15.4 22L4 29Z M8 12L11 11L13 19L10 25L12 35L8.6 37L6.6 25L9.4 18Z" />
    <path fill={ocean} d="M28 12C27 5 31 2 35 2Q43 2 43 10Q43 16 35 25Q29 18 28 12Z" />
    <path fill={sky} d="M28 11Q27 3 34 2Q39 1.8 41 6Q43 12 35 21Q29 16 28 11Z" />
    <path fill={cream} d="M32 9.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0" />
  </>,
  camera: <g transform="rotate(-8 24 25)">
    <path fill={navy} d="M4 17Q4 13 8 13H14L17 8H28L31 13H40Q44 13 44 18V35Q44 40 39 40H9Q4 40 4 35Z" />
    <path fill={sky} d="M4 16Q4 12 8 12H14L17 7H27L30 12H38Q41 12 41 16V33Q41 36 37 36H8Q4 36 4 32Z" />
    <path fill={ocean} d="M4 22H41V32Q41 36 37 36H8Q4 36 4 32Z" />
    <circle cx="23" cy="24" r="10" fill={aqua} /><circle cx="23" cy="24" r="7.3" fill={navy} />
    <path fill={sky} d="M18 25Q18 19 24 18.9Q22 20.4 21.5 22Q20 22.5 18 25Z" />
    <rect x="32" y="14" width="6" height="3.4" rx="1.3" fill={lemon} />
    <path fill={cream} d="M16 12L18 9H25L26.5 12Z" />
  </g>,
  points: <>
    <path fill={ocean} d="M4 19L29 13Q32 12 34 15L40 33Q41 37 37 38L13 44Q9 45 8 41L3 24Q2 20 4 19Z" />
    <path fill={sky} d="M4 17L28 11Q31 10 32.3 14L37 31Q37.8 34 35 35L11 41Q8 42 7 38L2.7 21.5Q2 18 4 17Z" />
    <path fill={aqua} d="M5 20L29 14L30 17L6 23Z M10 34L20 31.4L21 34L11 36.6Z" />
    <circle cx="33" cy="17.6" r="12" fill="var(--cat-sampah)" /><circle cx="31.8" cy="15.4" r="11.6" fill={mango} />
    <circle cx="31.8" cy="15.4" r="8.7" fill={lemon} />
    <path fill="var(--cat-sampah)" d="M27 10.8L29.8 10.1L30.6 14L33.3 9.3L36.8 8.6L33.3 15L38 19.2L34.5 20.1L31.2 17L31.9 20.7L29.2 21.4Z" />
  </>,
  trophy: <>
    <path d="M14 12H5Q5 25 18 26M33 12H43Q42 24 29 26" fill="none" stroke={mango} strokeWidth="4" strokeLinejoin="round" />
    <path fill={mango} d="M11 7H36L34 20Q32 29 26 31V36L32 38V41H16V38L22 36V31Q15 29 13 21Z" />
    <path fill={lemon} d="M12 7H30Q32 22 25 27Q18 28 15 20Z" />
    <path fill={cream} d="M22 10.5L24 14.1L28.1 14.7L25.2 17.7L25.8 21.8L22 20L18.3 22L18.8 17.8L15.9 14.9L20.1 14.1Z" />
    <path fill={navy} d="M15 37H32L35 42H12Z" />
  </>,
  crown: <>
    <path fill={mango} d="M3 12L14 19L23 5Q24 3 25 5L33 18L45 10L40 35L10 38Z" />
    <path fill={lemon} d="M4 12L15 21L24 6L32 21L43 12L38 30L10 32Z" />
    <path fill={coral} d="M20 23L24 17L28 22L24 28Z" /><path fill="var(--cat-sampah)" d="M10 35L40 32L39.6 36L11 39Z" />
  </>,
  karung: <>
    <path fill={forest} d="M18 14L13 5L21 7L27 4L32 6L28 14Q37 20 40 33Q42 42 29 43H17Q5 42 8 32Q11 21 18 14Z" />
    <path fill={mint} d="M18 16L27 15Q34 23 34 34Q33 40 25 40H17Q9 39 10 33Q12 23 18 16Z" />
    <path fill={leaf} d="M17 5L21 9L27 6L25 13L20 14Z M13 33Q17 30 20 24L19 32L15 37Z" />
    <path fill={mango} d="M16 13L29 11L30 15L17 17Z" />
  </>,
  sapu: <>
    <path fill={forest} d="M24 24L35 5Q36 3 38 4Q40 5 39 7L27 26Z" />
    <path fill={mango} d="M18 20L30 27Q29 37 23 44Q11 42 3 34Q13 30 18 20Z" />
    <path fill={lemon} d="M18 23L26 28Q24 36 19 42L15 40L19 32L11.6 38.2L6 34.5Q13 30 18 23Z" />
    <path fill={ocean} d="M18 18L31 25L29 30L16 23Z" />
  </>,
  cangkul: <>
    <path fill={mango} d="M7 37L32 8L36 12L12 42Q10 44 8 42L6 40Q5 39 7 37Z" />
    <path fill={lemon} d="M8 37L32 9L33.7 10.7L10 39.5Z" />
    <path fill={navy} d="M22 6Q29 4 35 9L43 17L36 31L24 25L31 15Z" />
    <path fill={sky} d="M32 13L40.6 17.8L34.8 27.6L25.3 23.7Z" />
  </>,
  sarung: <>
    <path fill={forest} d="M11 29L5 17Q4 13 7 13L13 19L10 9Q9 6 12 6L17 16L15 5Q15 2 18 3L22 15L22 5Q22 2 25 4L28 18L31 10Q33 7 35 10L32 25Q31 29 27 33L27 38L14 40Z" />
    <path fill={leaf} d="M13 25L8 17L15 22L12 10L18.5 20L17 6L22 19L24 8L27 22L31 15L29 25Q27 30 24 32L15 34Z" />
    <path fill={mint} d="M11 35L28 31L31 39L14 44Z" />
  </>,
  esteh: <>
    <path fill={forest} d="M25 18L30 4L39 2L40 5L33 7L29 20Z" />
    <path fill="var(--cat-sampah)" d="M8 15L38 13L35 38Q34.7 42 30.5 42.5L19 44Q15 44 14.3 40Z" />
    <path fill={mango} d="M11 17L34.5 15L32 37Q31.7 40 28 40.5L18 41Z" />
    <path fill={lemon} d="M11 17L34.5 15L33.6 21Q29 23 24 22Q18 20 12.8 23Z M15 24L19.8 22.6L21.2 27L16.7 28.3Z M24 27L28.6 25L30.6 29.5L26 31Z" />
    <path fill={forest} d="M7 13.5L38 11.5L40 16L8 18.5Z" /><path fill={mint} d="M7 13L37 11L38 13.6L7.5 15.5Z" />
  </>,
  print: <>
    <path fill={navy} d="M13 4L34 4L34 17H38Q42 17 42 21V34Q42 37 38 37H8Q5 37 5 33V21Q5 17 9 17H13Z" />
    <path fill={aqua} d="M15 6H32V18H15Z" /><path fill={sky} d="M8 16H37Q40 16 40 19V29H5V20Q5 16 8 16Z" />
    <path fill={ocean} d="M10 27H36V33H10Z" /><path fill={cream} d="M13 29H34L32 41H11Z" />
    <path fill={ocean} d="M16 32H29L28.7 34H15.7Z M15 36H25L24.8 37.8H14.8Z" /><circle cx="34" cy="21" r="2.1" fill={cream}/>
  </>,
  cukur: <>
    <path fill={navy} d="M20 27L33 6Q36 3 42 3Q38 13 26 28L20 33Z" />
    <path fill={sky} d="M21 29L36 7L40 4Q35 15 25 27Z" />
    <path fill={ocean} d="M13 4Q19 5 21 10L31 31L26 34L15 12Z" />
    <path fill={aqua} d="M14 5Q18.8 7.8 20.3 11L27 26L23.8 25Z" />
    <path d="M10.5 26Q16 24 19.3 29Q21 33 16.8 37Q12.3 41 8.4 38Q4.4 34.8 7.8 29.3Z" fill="none" stroke={forest} strokeWidth="4.3" />
    <path d="M27 30Q31.3 27 36.3 30.6Q41.8 35.4 39 39.8Q35.8 44.6 30 41.2Q24 37.3 25.2 32.8Z" fill="none" stroke={forest} strokeWidth="4.3" />
    <path d="M8.7 29Q12.6 24.9 16.7 28.4M28.6 30.7Q34 27.8 38.2 34" fill="none" stroke={leaf} strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="23.5" cy="24.8" r="2.2" fill={lemon} />
  </>,
  sertifikat: <>
    <path fill={forest} d="M9 8L36 5Q41 4 42 9L43 14L38 15L37 35Q37 39 33 39L9 42Q5 42 5 38L6 13Q6 10 9 8Z" />
    <path fill={lemon} d="M9 9L34 6Q37 6 37 9L34 35Q34 37 31 37L8 40Z" />
    <path fill="var(--cat-sampah)" d="M13 14L29 12L28.5 15L13 17Z M12 20L25 18.5L24.7 20.5L12 22Z" />
    <path fill={ocean} d="M24 32L30 30L34 42L29 40L26 44Z" /><circle cx="27" cy="29" r="6" fill={sky}/><circle cx="27" cy="29" r="3" fill={aqua}/>
  </>,
  nobar: <>
    <path fill={navy} d="M3 18L33 12L37 33L7 38Z" /><path fill={sky} d="M4 16L32 11L34 24L6 30Z" />
    <path fill={aqua} d="M2 10L31 4L33 12L4 18Z"/><path fill={navy} d="M5 10L10 9L7 15L2.9 16Z M16 8L21 7L18 13L13 14Z M26 5.7L30.5 5L28 11L23 12Z" />
    <path fill={mango} d="M24 34Q23 28 31 21Q38 14 42 19Q46 25 37 35Q30 44 24 39Z" /><path fill={lemon} d="M26 34Q26 29 33 22Q39 17 41 20Q44 24 37 32Q30 40 26 38Z" />
    <path fill={mango} d="M33 25L35 23L37 24.5L35 26.4Z M29.6 29L31.6 26.9L33.8 28.5L31.5 30.8Z M34.9 28.6L37 26.5L38.6 28L36.7 30.2Z" />
    <path fill={leaf} d="M20 28Q27 30 28 36Q35 29 44 28Q38 39 30 40L23 44L21 41L25 37Z" />
  </>,
}

type SpotKind = keyof typeof drawings

export function SpotArt({ kind, size = 40 }: { kind: SpotKind; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" className="flex-none" aria-hidden="true">{drawings[kind]}</svg>
}
