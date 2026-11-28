import type { Category } from '../lib/types'

// Bentuk utama tetap terbaca di pin kecil. Detail memakai warna cakram atau ubin di bawahnya.
const symbols: Record<Category, { body: string; detail?: string }> = {
  sampah: {
    body: 'M5.1 9.2L18.9 8.1L18.5 19.2Q18.4 21 16.5 21.2L9.5 21.7Q7.7 21.8 7.3 20.1ZM3.8 5.8L8.5 5.1L8.5 4Q8.4 2.8 9.8 2.6L13 2.2Q14.6 2 14.9 3.4L15.1 4.1L18.8 3.6Q20.2 3.5 20.5 4.9L20.7 5.9L3.7 8.1Z',
    detail: 'M9.5 11.1L11.1 11L12 18.3L10.4 18.4ZM14.3 10.7L15.9 10.6L16 18L14.4 18.1Z',
  },
  got: {
    body: 'M12.2 1.9C11.2 4.4 6.6 8.6 6.6 12A5.5 5.5 0 0 0 17.6 12C17.6 8.9 14.1 5.2 12.2 1.9ZM2.1 18.3Q4.4 15.8 7.9 17.5Q11.8 19.8 15.2 18.1Q19.2 15.8 22 17.4L21.1 20Q18.7 19.3 16.3 20.8Q11.9 23 7.1 20.3Q4.9 19.2 3.1 21Z',
    detail: 'M9.3 10.4Q9.1 13.5 12.3 14.3Q11.6 16.2 9.7 15Q7.4 13.2 9.3 10.4Z',
  },
  rusak: {
    body: 'M13.8 3.2Q16.4 1.4 19.3 2.5L15.8 6.1L16.4 8.6L18.8 9.1L22.1 5.7Q23.2 9.5 20.7 12Q18.2 14.4 14.8 13.3L7.8 21Q5.9 23 3.8 21.1Q1.6 19.1 3.6 16.9L11 9.9Q10.2 5.8 13.8 3.2Z',
    detail: 'M6.9 18.7A1.2 1.2 0 1 1 4.5 18.7A1.2 1.2 0 1 1 6.9 18.7Z',
  },
  taman: {
    body: 'M11.2 18.4V15C5.8 15.2 2.7 11.6 2.4 6.8Q9.6 6 12 11.7Q13.2 4.7 21.7 3.1Q22 11.5 13.7 13.8V18.2Q17.8 18.1 20.2 21.3H3.9Q6.2 18.9 11.2 18.4Z',
    detail: 'M14.4 11.4Q16 8.3 19.1 6.4Q17.2 9.4 14.4 11.4Z',
  },
  bantu: {
    body: 'M8.5 5.2C9.7 2.5 13.2 2.7 14.3 5.1C16.7 2.3 20.1 3.5 20 6.4C19.8 9.3 16.2 11.4 13.7 13C11.3 11.4 7.1 8.4 8.5 5.2ZM1.3 15.9L5 11.5Q5.7 10.7 7.1 11.2L12.3 13.4L15.5 13.3Q17.8 13.4 17 15Q16.7 15.8 15.4 16L10.7 16.3L10.9 17.7L16.4 17Q17.8 16.9 19 15.5L21 13.2Q22.7 11.8 23.1 13.5Q23.2 14.3 22.4 15.3L19 19.3Q17.8 20.5 16 20.7L8.3 21.5Q7.2 21.6 6.3 20.9Z',
  },
}

export function catIconSvg(
  cat: Category,
  size = 24,
  stroke = 'var(--color-ink)',
  fill = 'var(--color-inverse)',
): string {
  const { body, detail } = symbols[cat]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}">
    <path d="${body}" fill="${stroke}"/>
    ${detail ? `<path d="${detail}" fill="${fill}"/>` : ''}
  </svg>`
}

export const checkPath = 'M4.4 12.5L9.4 17.1L19.9 6.8'
