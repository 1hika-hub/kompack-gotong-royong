import type { CharacterId } from './cast'

interface Performance {
  period: number
  /** Poros kaki yang menahan berat badan. */
  foot: number
  lean: number[]
  head: number[]
  left: number[]
  right: number[]
  /** Sudut sapaan relatif terhadap pose tangan yang sudah digambar. */
  wave: number
  prop?: number[]
}

// Jeda di tengah siklus memberi waktu bagi tiap aksi untuk terbaca.
export const performances: Record<CharacterId, Performance> = {
  kompi: {
    period: 2.9,
    foot: 118,
    wave: -19,
    lean: [0, -1, 3, 2, 0],
    head: [0, -5, 5, 3, 0],
    left: [0, 5, -13, -8, 0],
    right: [0, -8, 6, -3, 0],
  },
  resik: {
    period: 2.65,
    foot: 72,
    wave: -48,
    lean: [0, 3, -2, -1, 0],
    head: [0, 5, -5, -3, 0],
    left: [0, -5, 9, 5, 0],
    right: [0, -7, 9, 7, 0],
  },
  asih: {
    period: 3.6,
    foot: 139,
    wave: 37,
    lean: [0, -2, 1, 1, 0],
    head: [0, -3, 4, 2, 0],
    left: [0, 7, -12, -4, 0],
    right: [0, 7, -8, -5, 0],
    prop: [0, -9, 10, 3, 0],
  },
  tunas: {
    period: 4.4,
    foot: 82,
    wave: -68,
    lean: [0, -2, -3, 0, 0],
    head: [0, -6, -8, 2, 0],
    left: [0, 5, 6, -2, 0],
    right: [0, -4, -5, 1, 0],
    prop: [0, -22, -24, 4, 0],
  },
  jaga: {
    period: 5.1,
    foot: 70,
    wave: 20,
    lean: [0, 1, 3, 1, 0],
    head: [0, -7, 8, 8, 0],
    left: [0, 6, -3, -3, 0],
    right: [0, -20, 12, 12, 0],
  },
  rt: {
    period: 3.95,
    foot: 117,
    wave: -29,
    lean: [0, -1, 2, 0, 0],
    head: [0, -6, 5, 1, 0],
    left: [0, 3, -5, -2, 0],
    right: [0, 9, -13, -11, 0],
  },
}
