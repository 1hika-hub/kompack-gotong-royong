import { RIGS } from './castArtwork'
import type { EyeArtwork } from './castEyes'

export type CharacterId = 'kompi' | 'resik' | 'asih' | 'jaga' | 'tunas' | 'rt'

export const CHARACTERS: Record<CharacterId, { name: string; role: string }> = {
  kompi: { name: 'Kompi', role: 'Kucing oren paling kompak' },
  resik: { name: 'Resik', role: 'Jagoan kebersihan' },
  asih: { name: 'Bu Asih', role: 'Siap bantu tetangga' },
  tunas: { name: 'Mbah Tunas', role: 'Juru rawat taman' },
  jaga: { name: 'Mang Jaga', role: 'Teman ronda malam' },
  rt: { name: 'Pak RT', role: 'Pengurus kampung' },
}

export interface Limb {
  html: string
  /** titik putar di bahu */
  px: number
  py: number
  /** benda yang dipegang tangan ini (ikut berputar bersama lengan) */
  hold?: string
  grip?: { x: number; y: number }
}
export interface Rig {
  /** skala tubuh dari titik tanah (karakter pendek < 1) */
  scale?: number
  back?: string
  ground?: string
  backPivot?: { x: number; y: number }
  legs: string
  neck?: string
  body: string
  armL: Limb
  armR: Limb
  leftArmInFront?: boolean
  rightArmInFront?: boolean
  /** lengan yang melambai */
  wave: 'L' | 'R'
  head: { px: number; py: number; placement: string; back?: string; base: string; top?: string }
  sway?: { html: string; px: number; py: number; deg: number }
  eyes: EyeArtwork
  nose?: string
  glasses?: string
  /** kumis/kumis kucing, digambar di atas mulut */
  over?: string
  mouth: { x: number; y: number; w: number; rest?: string }
}

export const INK = '#302737'
export const MOUTH = '#643b3a'
const TONGUE = '#eb907e'

export { RIGS }

/* ── wajah: potongan yang dipakai komponen beranimasi & SVG statis ── */
// SVG statis dapat muncul beberapa kali dalam dokumen yang sama.
let staticEyeId = 0
function restingEyes(eyes: EyeArtwork) {
  const id = `cast-eye-static-${++staticEyeId}`
  return `<defs><clipPath id="${id}"><path d="${eyes.opening}"/></clipPath></defs>
    <path d="${eyes.opening}" fill="${eyes.fill}"/>
    <g clip-path="url(#${id})">${eyes.gaze}</g>${eyes.lids}`
}

export const smileSvg = (r: Rig) => {
  if (r.mouth.rest) return r.mouth.rest
  const { x, y, w } = r.mouth
  return `<path d="M${x - w / 2} ${y}Q${x} ${y + w * 0.19} ${x + w / 2} ${y - 2}C${x + w * 0.32} ${y + w * 0.4} ${x - w * 0.22} ${y + w * 0.55} ${x - w / 2} ${y}Z" fill="${MOUTH}"/>`
}
export const openMouthSvg = (r: Rig, big = 1) => {
  const { x, y } = r.mouth
  const w = r.mouth.w * big
  const h = w * 0.47
  return `<path d="M${x - w / 2} ${y - 2}H${x + w / 2}Q${x + w / 2} ${y + h} ${x} ${y + h}Q${x - w / 2} ${y + h} ${x - w / 2} ${y - 2}Z" fill="${MOUTH}"/>
    <ellipse cx="${x}" cy="${y + h * 0.66}" rx="${w * 0.26}" ry="${h * 0.2}" fill="${TONGUE}"/>`
}
export const shadowSvg = `<ellipse cx="102" cy="233" rx="50" ry="5" fill="${INK}" opacity=".1"/>`

/** Karakter statis dengan urutan lapisan yang sama seperti versi animasi. */
export function characterSvg(who: CharacterId = 'kompi', opts: { shadow?: boolean; viewBox?: string; happy?: boolean; /** hanya kepala & badan (ikon) */ bust?: boolean } = {}): string {
  const r = RIGS[who]
  const eyes = opts.happy ? r.eyes.closed : restingEyes(r.eyes)
  const face = `${eyes}${r.eyes.brows}${r.nose ?? ''}${opts.happy ? openMouthSvg(r) : smileSvg(r)}${r.over ?? ''}${r.glasses ?? ''}`
  const s = r.scale ?? 1
  const left = (r.armL.hold ?? '') + r.armL.html
  const right = (r.armR.hold ?? '') + r.armR.html
  const head = `${r.head.back ?? ''}${r.head.base}${face}${r.head.top ?? ''}${r.sway?.html ?? ''}`
  const posedHead = `<g transform="${r.head.placement}">${head}</g>`
  const torso = `${r.neck ?? ''}${r.body}`
  const behind = (r.leftArmInFront ? '' : left) + (r.rightArmInFront ? '' : right)
  const inFront = (r.leftArmInFront ? left : '') + (r.rightArmInFront ? right : '')
  const figure = behind + torso + posedHead + inFront
  const body = opts.bust ? head : `${r.ground ?? ''}${r.back ?? ''}${r.legs}${figure}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opts.viewBox ?? '0 0 200 240'}">${opts.shadow === false ? '' : shadowSvg}${s === 1 ? body : `<g transform="translate(${100 * (1 - s)} ${232 * (1 - s)}) scale(${s})">${body}</g>`}</svg>`
}
