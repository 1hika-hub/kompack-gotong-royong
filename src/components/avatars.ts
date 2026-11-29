// Indeks avatar tersimpan di profil warga. Pertahankan urutan delapan potret ini.
type Hair = 'pendek' | 'panjang' | 'hijab' | 'topi' | 'keriting' | 'kuncir' | 'jabrik' | 'kerudung'
interface Portrait {
  style: Hair
  bg: string
  skin: string
  shade: string
  shirt: string
  hair: string
  trim: string
  flip?: boolean
}
const portraits: Portrait[] = [
  {
    style: 'pendek',
    bg: '#cde6e7',
    skin: '#bd815e',
    shade: '#995c47',
    shirt: '#3d657b',
    hair: '#392e32',
    trim: '#f1c573',
  },
  {
    style: 'panjang',
    bg: '#f4d9d2',
    skin: '#df9e78',
    shade: '#bb775e',
    shirt: '#b75a64',
    hair: '#49313b',
    trim: '#fae5bd',
    flip: true,
  },
  {
    style: 'hijab',
    bg: '#deead7',
    skin: '#d69a76',
    shade: '#b5785d',
    shirt: '#38695f',
    hair: '#588c78',
    trim: '#a9d8b7',
  },
  {
    style: 'topi',
    bg: '#f6e6c3',
    skin: '#a76950',
    shade: '#895443',
    shirt: '#dc9850',
    hair: '#bc6253',
    trim: '#82423f',
    flip: true,
  },
  {
    style: 'keriting',
    bg: '#cde5db',
    skin: '#995e49',
    shade: '#764738',
    shirt: '#32695f',
    hair: '#342b35',
    trim: '#c4e4c9',
  },
  {
    style: 'kuncir',
    bg: '#f8ddc6',
    skin: '#ce906e',
    shade: '#ae6d56',
    shirt: '#c76946',
    hair: '#50363a',
    trim: '#f1bf5d',
    flip: true,
  },
  {
    style: 'jabrik',
    bg: '#d7e3ee',
    skin: '#be835f',
    shade: '#9e6249',
    shirt: '#465877',
    hair: '#36323b',
    trim: '#b1ccdf',
    flip: true,
  },
  {
    style: 'kerudung',
    bg: '#e2e8d8',
    skin: '#ad7458',
    shade: '#8f5645',
    shirt: '#345e68',
    hair: '#327976',
    trim: '#92c2b1',
  },
]
export const AVATAR_COUNT = portraits.length
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`


const portraitEyes: Record<Hair, string> = {
  pendek:
    shape('M17.3 19.2L19.6 17.5L24 18.2L24.2 19.1L20 18.8Z M28.2 18.2L31.9 16.6L34.5 17.1L34.7 17.9L32 17.7Z', '#594038') +
    shape('M17.8 22.2Q21.1 19.2 24.6 21.3L24.3 22Q23.5 21.7 22.5 21.7Q22.6 23.7 20.7 23.5Q19.8 23.4 20 22Z M28.5 21.4Q30.5 18.8 34.7 20.1L34 21.1L33 21Q33 22.8 31.3 22.7Q30.3 22.6 30.6 21.3Z', '#57392e'),
  panjang:
    shape('M17.5 18.8Q20.8 15.7 24.1 17.9L24.3 18.5Q21 17.4 18 19.3Z M28.4 17.5Q31.3 14.9 34.1 16.5L34.3 17.2Q31.7 16.3 28.7 18Z', '#6a443d') +
    shape('M16.7 20.5L18.8 21.5Q21.7 19.5 24.6 21.6Q23.5 21.4 22.8 21.5Q22.9 23.6 20.9 23.4Q19.5 23.4 19.4 22.8Q17.5 23.5 16.7 20.5Z M28.1 21Q30 18.7 33.2 19.8L35.4 17.9Q35 20.5 33.5 21.2Q32.1 23.2 30.8 22Q30.3 21.4 30.6 20.6Z', '#53353a'),
  hijab:
    shape('M17.3 19.8Q20.6 16 23.8 18.3L24.2 19.1Q21.1 17.8 17.6 20.2Z M28.1 18.5Q31.7 14.8 34.8 17.2L34.9 18Q31.8 16.5 28.4 19Z', '#754e40') +
    shape('M16.6 21.9L18 22.4Q21.3 18.4 24.5 22.6Q21.5 21.3 19.1 23.5Q17.5 24.1 16.6 21.9Z M28 21.6Q29.7 17.9 33.5 20.1L35.3 19Q34.9 21.9 33.3 21.6Q30.5 20.3 28 21.6Z', '#633c32'),
  topi:
    shape('M17.6 19.5L19.3 18.1L24.1 18.9L24.5 20L19.6 19.2Z M28.4 18.8L33.6 16.8L34.7 17.4L33.7 18.1L28.6 19.7Z', '#4c3833') +
    shape('M17.4 22.5L20 21.2L24.7 21.4L23.6 22.5L21.4 22.4L20.7 23.4L18.9 23.4L19.2 22.5Z M28.4 21.6L32 19.8L34.8 19.7L34.4 20.7L32 21.2L31.4 22.4L29.7 22.6L29.9 21.7Z', '#47352f'),
  keriting:
    shape('M17.4 19.9Q19 16.7 23.1 17.6L24.3 18.7Q20 17.9 17.7 20.3Z M28.4 18.2Q31.1 15.4 34.4 17.4L34.5 18.5Q31.6 17.1 28.6 18.9Z', '#422d2d') +
    shape('M17.6 22.4Q20.3 18.5 24.5 21.1Q24.2 24.1 20.9 24.1Q18.6 24 17.6 22.4Z M28 21.3Q30.4 17.6 34.6 20.4Q33.9 23 30.9 22.8Z', '#e6b88e') +
    shape('M16.9 22.3Q20.3 17.7 24.7 20.9L24.5 21.6L23.6 21.2Q23.9 23.7 21.8 23.7Q20 23.5 20.6 21Q18.9 21.5 18 22.9Z M27.5 21.4Q30 17.1 34.7 19.8L35 20.8L33.6 20.4Q33.6 22.8 31.6 22.6Q30.1 22.4 30.7 20Q29.1 20.4 28.1 21.8Z', '#492f2d'),
  kuncir:
    shape('M17.5 17.9Q19.5 14.9 23.9 16.6L24.1 17.5Q20.8 16.1 17.8 18.5Z M28 18.5L33.6 17.7L34.9 18.5L30 19.2L28.3 19.4Z', '#634037') +
    shape('M17.1 21.9Q20.4 18.6 24.5 20.9Q20.9 23.5 17.1 21.9Z', '#e8ba91') +
    shape('M16.7 21.9Q20.2 18 24.7 20.5L24.6 21.3L23.4 21Q23.2 22.8 21.7 22.9Q20.4 22.6 20.6 21Q18.4 21.2 17.1 22.5Z M28.2 21.8Q30.9 19.6 35.1 20.3L34.1 21.4L33 21.4Q32.4 23.3 30.8 22.7L30.6 21.6Z', '#533730'),
  jabrik:
    shape('M17.4 18.1L20.6 16.7L24 17.1L24.5 17.9L20.8 17.7Z M28 17.3L31.5 15.8L34.8 16.2L34.8 17L31.8 16.8Z', '#58403c') +
    shape('M18.6 22.2Q20.7 19.6 23.7 21.7L23.5 22.3L22.4 22Q22.1 23.5 20.7 23.5L20.2 22.4Z M28.8 21.4Q30.7 18.8 33.8 20.6L33.8 21.4L32.4 21.2Q32.3 22.8 30.9 22.6L30.5 21.7Z', '#533a32'),
  kerudung:
    shape('M17.8 19.6Q21.4 17.8 24.4 19.3L24.5 20Q21 19 17.9 20.3Z M28 18.1Q30.6 16.4 34 17.6L34.6 18.4Q31.1 17.5 28.2 18.8Z', '#694a3b') +
    shape('M17.2 21.8Q20.6 20.4 24.5 22.1Q22.1 24.1 18.9 23.2Z M28.1 21Q31.7 19.4 34.8 20.4Q33 22.9 30.1 22.4Z', '#674538') +
    shape('M18.8 24.3Q20.8 24.9 22.8 24.4Q21.1 25.8 18.8 24.3Z M32 23.4L34.2 22.6L33.7 23.5Z', '#945e4b'),
}

const portraitMouths: Record<Hair, string> = {
  pendek: shape('M22.5 29Q26 29.8 30.2 27.9Q29 30.5 26.5 30.8Q24 31 22.5 29Z', '#70463b'),
  panjang: shape('M22 28.8Q26 30 30.7 27.5Q28 32.4 24.9 31.2Z', '#8d4d49'),
  hijab: shape('M21.5 28Q26.5 30.1 31 27.3Q28.9 32.1 26.4 32.1Q23 32.4 21.5 28Z', '#7d4740') +
    shape('M23.2 28.8Q26 29.7 29.5 28.4Q26.6 30.6 23.7 29.8Z', '#f4d4ae'),
  topi: shape('M22.8 29.8L26.2 29.4L30.8 28Q29.6 30.2 26.4 30.5Z', '#663e33'),
  keriting: shape('M22.3 28.2Q26.5 30.3 31.1 27.7Q29.2 32.6 25.8 31.8Q23.8 31.5 22.3 28.2Z', '#643936'),
  kuncir: shape('M21.8 29.3Q25.1 30.3 28.2 28.8L31 27.1Q29.7 30.8 26.5 31.2Q23.6 31.4 21.8 29.3Z', '#82483b'),
  jabrik: shape('M22.7 29Q26.1 29.9 30.4 28.2Q28.1 31.2 24.6 30.3Z', '#75503e'),
  kerudung: shape('M22.8 28.9Q25.4 29.8 27.4 29L30.5 27.8Q29.4 30.4 26.3 30.9Q24.2 30.8 22.8 28.9Z', '#754738'),
}

function hairOf({ style, hair, trim }: Portrait): [string, string] {
  switch (style) {
    case 'pendek':
      return ['', shape('M11 22Q7 15 12 10Q16 5 26 6Q32 3 38 9Q41 15 34 18Q29 19 28 14Q23 20 16 19L14 25Z', hair)]
    case 'panjang':
      return [
        shape('M8 39Q12 30 10 20Q9 5 23 5Q38 3 39 18L42 37Q35 44 25 37Q17 44 8 39Z', hair),
        shape('M11 22Q9 11 16 7Q29 1 36 13L36 18Q29 16 27 11Q24 18 15 21L13 27Z', hair),
      ]
    case 'hijab':
      return [
        shape('M7 36Q9 31 9 19Q10 4 23 4Q36 3 38 17L41 36L33 43L26 41L17 45Z', hair),
        shape('M13 18Q15 7 24 7Q32 7 36 16Q28 16 25 12Q21 17 13 20Z', hair) +
          shape('M12 28Q19 37 32 34Q28 39 19 41Q14 37 12 28Z', trim),
      ]
    case 'kerudung':
      return [
        shape('M7 39Q10 32 9 20Q8 7 19 5Q34 1 38 14Q40 20 39 27L44 38Q36 41 31 38L23 45Z', hair),
        shape('M12 21Q10 10 21 7Q31 4 37 16Q27 15 24 10Q21 17 12 21Z', trim) +
          shape('M12 28Q21 38 33 32Q31 38 22 42Q15 39 12 28Z', hair),
      ]
    case 'topi':
      return [
        '',
        shape('M10 17L12 27L16 24L18 15Z', '#403439') +
          shape('M9 17Q8 6 19 4Q33 1 37 14L30 18Z', hair) +
          shape('M9 17Q33 10 41 13Q45 15 42 17Q29 17 11 22Z', trim),
      ]
    case 'keriting':
      return [
        '',
        shape(
          'M10 25Q6 24 8 19Q4 15 8 11Q7 6 13 6Q15 1 21 4Q26 0 30 4Q36 2 38 8Q43 11 40 16Q40 21 35 21L33 17Q29 20 25 16Q21 20 16 18L14 24Z',
          hair,
        ),
      ]
    case 'kuncir':
      return [
        shape('M12 8Q8 1 4 5Q-1 9 4 14Q1 21 5 26Q9 21 9 16Q15 14 12 8Z', hair) + shape('M8 11L14 8L16 13L11 16Z', trim),
        shape('M11 24Q8 14 14 8Q26 1 35 10L37 17Q29 17 25 12Q20 18 14 19L14 24Z', hair),
      ]
    case 'jabrik':
      return [
        '',
        shape('M11 25L8 16L10 11L8 7L16 9L18 3L24 7L31 2L32 7L39 7L36 15Q31 18 26 14Q20 19 15 18L14 24Z', hair),
      ]
  }
}

export function avatarSvg(index: number): string {
  const a = portraits[((index % AVATAR_COUNT) + AVATAR_COUNT) % AVATAR_COUNT]
  const [back, front] = hairOf(a)
  const scarf = a.style === 'hijab' || a.style === 'kerudung'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
    <rect width="48" height="48" fill="${a.bg}"/>
    <g${a.flip ? ' transform="translate(48 0) scale(-1 1)"' : ''}>
      ${shape('M3 49Q5 39 16 36L23 33L31 34Q42 36 47 49Z', a.shirt)}
      ${back}
      ${scarf ? '' : shape('M20 29L30 28L31 35L26 40L19 36Z', a.shade) + shape('M18 35L25 39L22 42L16 37ZM26 39L31 34L34 36L30 42Z', a.trim)}
      ${scarf ? '' : shape('M14 21Q8 18 9 24Q10 28 15 27Z', a.skin)}
      ${shape('M13 19Q14 8 25 8Q36 8 37 19L36 25Q35 31 29 34Q22 37 17 32Q11 28 13 19Z', a.skin)}
      ${front}
      ${portraitEyes[a.style]}
      ${shape('M26 22L28 25.5Q27 27 24.5 26Z', a.shade)}
      ${portraitMouths[a.style]}
      ${a.style === 'jabrik' ? '<g stroke="#3b3644" stroke-width="1.15" fill="none"><rect x="17.5" y="19" width="8" height="6.3" rx="2"/><rect x="27.7" y="18.2" width="7.3" height="6.3" rx="2"/><path d="M25.5 21L27.7 20.7"/></g>' : ''}
    </g>
  </svg>`
}
