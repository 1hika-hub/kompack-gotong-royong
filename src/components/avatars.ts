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
  const eye = (x: number, y: number) =>
    `<ellipse cx="${x}" cy="${y}" rx="2.45" ry="2.85" fill="#fffaef"/><ellipse cx="${x + 0.3}" cy="${y}" rx="1.5" ry="1.85" fill="#302737"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
    <rect width="48" height="48" fill="${a.bg}"/>
    <g${a.flip ? ' transform="translate(48 0) scale(-1 1)"' : ''}>
      ${shape('M3 49Q5 39 16 36L23 33L31 34Q42 36 47 49Z', a.shirt)}
      ${back}
      ${scarf ? '' : shape('M20 29L30 28L31 35L26 40L19 36Z', a.shade) + shape('M18 35L25 39L22 42L16 37ZM26 39L31 34L34 36L30 42Z', a.trim)}
      ${scarf ? '' : shape('M14 21Q8 18 9 24Q10 28 15 27Z', a.skin)}
      ${shape('M13 19Q14 8 25 8Q36 8 37 19L36 25Q35 31 29 34Q22 37 17 32Q11 28 13 19Z', a.skin)}
      ${front}
      ${shape('M18 19Q20 16.5 24 18L24 19.2Q20 18.4 18 20ZM28.5 17.5Q31 15.9 34 17.6L34 18.7Q31 17.9 28.5 18.8Z', '#574046')}
      ${eye(21.5, 22)}${eye(31.3, 21.2)}
      ${shape('M26 22L28 25.5Q27 27 24.5 26Z', a.shade)}
      ${shape('M22 28.5Q26.5 30 30.5 27.6Q27 34.6 22 28.5Z', '#653c3a')}
      ${a.style === 'jabrik' ? '<g stroke="#3b3644" stroke-width="1.15" fill="none"><rect x="17.5" y="19" width="8" height="6.3" rx="2"/><rect x="27.7" y="18.2" width="7.3" height="6.3" rx="2"/><path d="M25.5 21L27.7 20.7"/></g>' : ''}
    </g>
  </svg>`
}
