import type { Category } from '../lib/types'

// Small symbols are rasterized by MapLibre as well as displayed inline.
const small: Record<Category, [string, string]> = {
  sampah: [
    'M5 8.5L19 7.8L18.2 19.8Q18 22 15.7 22H9.1Q7.1 22 6.8 19.9Z M3.2 5.5L8.7 4.5L9 2.7L13.2 2L14.1 3.5L19 2.9Q20.7 2.6 21.1 4.3L21.3 5.5L3.6 8Z',
    'M9.5 10.5H11L11.6 18.8H10Z M14 10.4H15.7L15.4 18.8H14Z',
  ],
  got: [
    'M9.8 1.5C8.2 4.2 4.6 7.1 4.6 10.7A5.1 5.1 0 0 0 14.8 10.7C14.8 7.8 12.7 4.7 9.8 1.5Z M2 17Q5.5 14.7 10 17Q13.2 18.8 17.6 16.1L20.8 14.6L22.2 17L18.9 18.9Q13.3 22.1 8.8 19.7Q5.7 18 2 20.1Z',
    'M7 9.4Q7.7 12.3 10.8 12.8Q9.9 14.4 8.2 13.5Q6.6 12.2 7 9.4Z',
  ],
  rusak: [
    'M14 3.2Q17.2.9 20.3 2.7L16.4 6.7L17.2 9.1L19.6 9.4L22.6 6.3Q23.7 13.9 16.5 14L14.8 13.7L7.1 21.6Q5 23.4 3.1 21.5Q1.2 19.5 3.2 17.4L11.6 9.9Q10.6 5.8 14 3.2Z',
    'M6.8 18.4A1.35 1.35 0 1 1 4.1 18.4A1.35 1.35 0 1 1 6.8 18.4Z',
  ],
  taman: [
    'M4.5 4.7Q10.4 4.4 12 10.2Q13.6 3.1 20.8 2.1Q21.1 9 14 11.4L13.2 13H21L20.7 16.6H19.1L17.8 21.6H7.5L6 16.6H4.6L4.2 13H11L10.4 11.6Q4.3 10.4 4.5 4.7Z',
    'M7 14.7H17.8V16H7Z',
  ],
  bantu: [
    'M8.1 5.7C8 2.3 12.1 1.7 13.7 4.5C16.7 1.2 20.2 3.5 19.2 6.5Q18.1 9.7 13.1 12.3Q8.3 9.1 8.1 5.7Z M1.4 15.6L4.7 11.6L8 12.1L11.8 14H15.5Q17.1 14 16.6 15.4L15.4 16.1L10.4 16.5L10.7 18.1L16.4 17.3L20.9 12.9Q22.1 11.9 22.8 13.2Q23.3 14.3 22.4 15.5L18.7 20Q17.7 21 15.7 21.2L7.8 22Z',
    '',
  ],
}

// Each face of the larger object has a job: silhouette, lit face, or identifying detail.
const path = (d: string, color: string) => `<path d="${d}" fill="${color}"/>`
const service: Record<Category, string> = {
  sampah:
    path('M10 20L39 17L38 38Q38 41 34 42L18 44Q14 44 13 40Z', 'var(--cat-sampah)') +
    path('M12 20L34 18L32.7 37Q32.5 39 30 39.5L18.7 41Q16 41 15.6 38Z', 'var(--art-mango)') +
    path('M8 15L16 12L16 9Q16 7 18 6.5L24 5Q26 4.5 27 7L28 9.5L35 7.5Q38 6.8 39 10L40 12.8L8.2 21Q5 17 8 15Z', 'var(--cat-sampah)') +
    path('M9 15.5L36 8.8L37.5 11.5L8.6 18.7Z M19 9L24 7.8L24.7 10L19 11.8Z', 'var(--art-lemon)') +
    path('M18 24L21 23.7L22.2 35L19.6 35.5Z M26 23L29 22.8L28.6 34.4L26 34.9Z', 'var(--cat-sampah)'),
  got:
    path('M23 3C20 9 10 16 10 23C10 31 16.2 35 22.3 33.7C32 32 35.4 23.7 30.8 15Z', 'var(--cat-got)') +
    path('M22.5 5.5C20.3 12 12.6 17.8 12.6 23.4Q13 29.1 19.4 29.8Q26.3 29.6 28.3 23.5Q30 18.6 22.5 5.5Z', 'var(--art-sky)') +
    path('M17 18Q14 25 20.4 26Q16.6 28.6 14.7 24.5Q13.9 21.5 17 18Z', 'var(--art-cream)') +
    path('M3 33Q10.5 28.3 19.8 33.6Q27.1 38.2 36.5 31.4L42 28.4L45 34Q40.1 35.4 36.1 38.6Q27.1 44.1 17.6 39.1Q10.4 35.4 4 40Z', 'var(--cat-got)') +
    path('M34.8 18.3Q37 14.6 39.5 12.5Q43.1 19.5 39.3 21.8Q35.3 23.4 34.8 18.3Z', 'var(--art-sky)'),
  rusak:
    path('M26 9Q31 3 39.2 5.3L32.8 12.2L34 17L38.7 17.8L44 12.4Q46.1 23 37 26Q33.4 27.2 29.7 25.7L14.4 42.1Q10.3 46.2 5.5 42.2Q1.9 38.5 5.4 33.8L22.8 18.4Q21.7 13 26 9Z', 'var(--cat-rusak)') +
    path('M27.7 9Q32.7 4 38 5.5L31.6 11.9L33.3 18.5L39.1 19.3L43.7 14.4Q42.9 22.9 34.6 23.4L29.3 22.4L13.1 38.9Q10 42 7.2 39.7Q4.7 37.7 7 34.8L24.9 18Z', 'var(--art-coral)') +
    path('M27.7 12.3Q29.3 8.3 33.4 7.8L30.2 11.4Z M9.1 34.6Q11.6 33 13 35.1Q14 37.2 11.7 38.5Q9.3 39.6 8.3 37.4Q7.8 35.9 9.1 34.6Z', 'var(--art-cream)'),
  taman:
    path('M9 11Q19 9 23 18Q24 9 35 4Q38 17 26 21L25 26H21L21.5 21Q12 20 9 11Z', 'var(--cat-taman)') +
    path('M25 18Q24 8 35 4Q34 12 25 18Z M9 11Q18 11 21.5 18.8Q13 18.8 9 11Z', 'var(--art-leaf)') +
    path('M9 25L38 23.8L35 39Q34.6 42 31 42.2L17 43Q13.7 43 13 40Z', 'var(--cat-taman)') +
    path('M12 27L32 26L30.8 39L16.2 40Z', 'var(--art-leaf)') +
    path('M7 21.6L39 20.5Q40.5 20.5 40.3 22.1L39.8 27L7.5 28.5L6 23.4Z', 'var(--cat-taman)') +
    path('M8.4 22.2L34.7 21.4L34.2 25.2L8.8 26.3Z', 'var(--art-mint)'),
  bantu:
    path('M14 12Q13.2 5.2 20.6 5Q24.1 4.9 26 8.9Q29.7 2.7 35.1 6.8Q41.4 12.6 30.8 20.1L25 23.8Q16.3 18.4 14 12Z', 'var(--cat-bantu)') +
    path('M14.4 10.6Q15.6 3.8 22 6.4L26 11.1Q29.7 4.4 34.4 7.1Q37 13.6 25.3 20.7Q18.4 16.9 14.4 10.6Z', 'var(--art-rose)') +
    path('M7 28L13.5 24.2Q16 22.8 18.5 24L24 27H31Q34 27.2 33.1 30.2L28.4 32.7L23 32.9L22.8 35L30.8 33.8L40 25Q42.7 23.4 44 25.8Q45.2 27.7 43 30.9L36 39.1Q34 41.8 29 42L17.7 42.7L10.8 38Z', 'var(--cat-bantu)') +
    path('M7 28L13.8 24.4Q16 23.4 18.3 24.6L24.3 27.7L30.4 27.6Q32 28.1 31.2 29.7L21.1 32.2L23.3 36.4L31.7 34.6L41.8 25.4Q44.1 26.6 41.8 29.5L34.6 37.1Q33.2 38.8 29 39.1L16.8 39.9Z', 'var(--art-peach)') +
    path('M3 28L8.1 24.9L18.6 40L12 44.1Z', 'var(--cat-bantu)'),
}

export function catIconSvg(cat: Category, size = 24, stroke = 'var(--color-ink)', fill = 'var(--color-inverse)'): string {
  const [silhouette, cut] = small[cat]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}">${path(silhouette, stroke)}${cut ? path(cut, fill) : ''}</svg>`
}

export function serviceIconSvg(cat: Category, size: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}">${service[cat]}</svg>`
}

export const checkPath = 'M4.4 12.5L9.4 17.1L19.9 6.8'
