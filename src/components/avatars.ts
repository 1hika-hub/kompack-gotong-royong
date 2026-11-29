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


const eyeInk = '#513636'
const vanilla = '#fff0cf'

const portraitEyes: Record<Hair, string> = {
  pendek:
    shape('M17 18.7Q18.8 16.2 22.8 16.8L24.5 18.1L20.2 18.1Z M28.4 17.1Q31.7 14.2 34.2 16.2L34.1 17.1L31.7 16.7Z', eyeInk) +
    shape('M18 21Q19.2 18.4 22.7 19.6Q25.3 21.1 23.8 24Q22.1 26.1 19.6 24.9Q17.5 24 18 21Z M28.7 20Q30 17.6 33 18.5Q35.6 19.7 34.3 22.9Q32.4 25.6 29.9 23.8Q28.5 22.8 28.7 20Z', vanilla) +
    shape('M20 19.8Q22.3 18.9 22.8 21.1L21.5 22L22.7 22.4Q22.5 24.7 20.6 24.8Q18.7 24.4 19 22Z M30.7 18.7Q32.7 17.8 33.3 20L32 21L33 21.4Q32.7 23.6 31 23.8Q29.3 23.4 29.7 20.8Z', eyeInk),
  panjang:
    shape('M17 18.6Q20.6 15 24.5 17.3L24.6 18Q21 17.1 17.4 19.4Z M28 17.3Q31.5 14.2 34.7 16.2L34.6 17.1Q31.6 16.3 28.3 18Z', '#684342') +
    shape('M17.9 21.4Q21.4 18.6 24.6 21.2Q23.8 24.5 20.6 24.2Z M28.1 20.5Q31.8 17.4 34.3 19.9Q33.4 23.6 29.7 23Z', vanilla) +
    shape('M15.8 19.2L18.3 20.7Q21.7 17.8 24.9 21.3Q23.6 20.8 22.7 20.9Q22.9 23.6 20.7 24Q18.8 23.9 18.7 22.2Q16.7 22.7 15.8 19.2Z M27.8 20.9Q30.8 17.1 33.6 18.9L35.9 16.7Q35.7 20.8 33.5 21Q32.8 23.5 30.8 22.8Q29.8 22.3 30.2 20.4Z', '#52333d'),
  hijab:
    shape('M17 19Q20.1 15.2 24 17.6L24.3 18.4Q20.2 17.4 17.2 19.9Z M28.3 17.9Q31.3 14.4 35 16.6L35 17.5Q31.9 16.4 28.5 18.7Z', '#774a3b') +
    shape('M16.7 23.8Q20.7 15.2 24.9 22.6L24.3 23.4Q21.2 20.4 18.1 24.6Z M27.7 22.1Q30.6 14.8 35.5 20.6L35.1 21.7Q31.1 19.1 29.2 23.2Z', eyeInk) +
    shape('M16.2 24.2L14.9 23.8L15.6 25Z M35.1 22.4L36.5 21.3L36 23Z','#a56752'),
  topi:
    shape('M16.8 20.4L24.1 19.7L24.4 23.4Q21.7 25.6 18.6 24.2Z M28.4 19.4L34.9 18.2L34.7 21.8Q32.7 24.4 29.5 22.9Z', '#f5d39d') +
    shape('M16.3 20.2L24.3 19.2L24.7 20.8L22.8 21L23.1 23.2Q22.2 24.8 20.5 24L20 21.6L17.2 22Z M27.9 19.3L35.1 17.7L35.3 19.4L33.8 19.8L34 21.9Q33.1 23.4 31.5 22.8L31 20.4L28.4 21Z', '#4f352d'),
  keriting:
    shape('M17.1 19Q18.5 15.8 22.5 16.3L23.8 17.5Q20.2 17 17.5 20Z M28.3 17.6Q30.3 14.4 33.7 15.8L34.8 17.2Q31.5 16.1 28.6 18.5Z', '#452f30') +
    shape('M17.3 22.2Q17.5 18.4 21.4 18.7Q25.1 19 24.4 23.2Q23.4 26.1 20.3 25.7Q17.4 25.3 17.3 22.2Z M27.8 21Q28.3 17.2 31.9 17.5Q35.9 17.9 34.7 22.2Q33.8 25 30.8 24.5Q27.6 24 27.8 21Z', '#f9d99e') +
    shape('M19 20Q20.7 18.4 22.4 20L20.6 21.9L22.8 22.3Q22.4 25 20.2 25Q17.4 24.7 18.3 21.5Z M29.1 18.9Q31 17.3 32.6 18.8L30.9 20.8L33 21.1Q32.5 23.9 30.5 23.9Q27.8 23.5 28.5 20.5Z', '#57392f'),
  kuncir:
    shape('M17.1 18Q19.4 14.4 23.5 16.4L24 17.4Q20.9 16.5 17.6 18.8Z M28 18.2L33.5 16.9L35 17.9L29.1 19.2Z', '#6a4237') +
    shape('M17.2 21.7Q20.7 17.4 24.8 20.5Q24.3 24.8 20.1 24.6Z', vanilla) +
    shape('M16.4 21.7Q20.9 16.7 25.1 20.4L24.5 21.2L23.2 20.6Q23.3 24.4 20.9 24.4Q18.9 24.1 19.6 21.3L17.5 22.8Z M27.8 21.1L34.6 19.6L31.5 21.7L34.5 22.3L34.2 23.4L28 22.3Z', eyeInk),
  jabrik:
    shape('M18.3 21.1L24.1 20.1L24.2 22.1Q22.6 24.5 20.6 23.6Z M28.4 20.2L34.1 19.4L34.1 21.6Q32.2 23.7 29.9 22.7Z', vanilla) +
    shape('M18.5 21L24 20.1L24.4 21.2L22.5 21.5Q22.7 23.4 21.4 23.6L20.5 21.8L18.6 22Z M28.4 20.1L34.2 19.2L34.5 20.4L32.7 20.6Q32.7 22.5 31.4 22.8L30.4 21L28.6 21.3Z', '#5b3d33'),
  kerudung:
    shape('M17.3 19.2Q20.9 16.3 24.4 18.7L24.5 19.4Q20.9 18.2 17.5 20Z M28.1 18.3Q31.7 15.2 34.7 17.5L34.8 18.2Q31.8 17.4 28.4 19Z', '#724638') +
    shape('M17 21Q20.2 22.7 24.7 20.7Q23.4 25.2 20.4 24.1Z M28 20.2Q31.8 21.6 34.8 19Q34.1 23.6 30.8 23.4Z', '#f1c79f') +
    shape('M16.5 20.1Q20.1 22.6 24.8 19.9L24.6 21.6L23.2 22.2Q22.7 24.5 20.7 24Q19 23.7 19.2 22.4L16.9 21.6Z M27.6 19.4Q31.4 21.5 35 18.3L34.8 20L33.5 21Q33.2 23.5 31.1 23.2Q29.6 23 29.6 21.4L28.1 21.1Z', '#643d34'),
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
