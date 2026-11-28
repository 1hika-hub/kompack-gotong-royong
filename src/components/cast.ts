import { RIGS } from './castArtwork'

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
export interface Eye {
  x: number
  y: number
  w: number
  h: number
}
/** [x tengah, y atas, lebar, tebal, miring°] */
export type Brow = [number, number, number, number, number]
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
  rightArmInFront?: boolean
  /** lengan yang melambai */
  wave: 'L' | 'R'
  head: { px: number; py: number; placement: string; back?: string; base: string; top?: string }
  sway?: { html: string; px: number; py: number; deg: number }
  eyes: { l: Eye; r: Eye; pupil: number; /** arah lirikan bawaan −1..1 */ look?: number; lid?: { color: string; amount: number } }
  brows?: { l: Brow; r: Brow; color: string }
  nose?: string
  glasses?: string
  /** kumis/kumis kucing, digambar di atas mulut */
  over?: string
  mouth: { x: number; y: number; w: number; rest?: string }
}

export const INK = '#302737'
const WHITE = '#fffaef'
export const MOUTH = '#643b3a'
const TONGUE = '#eb907e'

export { RIGS }

/* ── wajah: potongan yang dipakai komponen beranimasi & SVG statis ── */
const eyesOf = (r: Rig) => [r.eyes.l, r.eyes.r]
// Kelopak atas lebih melengkung daripada kelopak bawah; kedua sudutnya meruncing.
const eyeShape = (eye: Eye) => {
  const { x, y, w, h } = eye
  return `M${x-w} ${y+1}C${x-w} ${y-h*.86} ${x-w*.35} ${y-h*1.21} ${x+w*.26} ${y-h}
    Q${x+w} ${y-h*.83} ${x+w} ${y-.5}C${x+w*.94} ${y+h*.84} ${x+w*.28} ${y+h} ${x-w*.16} ${y+h*.89}Q${x-w*.85} ${y+h*.83} ${x-w} ${y+1}Z`
}
export const eyeWhite = (r: Rig) => eyesOf(r).map(e => `<path d="${eyeShape(e)}" fill="${WHITE}"/>`).join('')
export const pupils = (r: Rig) => {
  const p = r.eyes.pupil
  const big = Math.max(r.eyes.l.w, r.eyes.r.w)
  return eyesOf(r)
    .map((e) => {
      const pr = p * Math.min(1, e.w / big + 0.08)
      const lx = (r.eyes.look ?? 0) * (e.w - pr)
      const x = e.x + lx
      return `<circle cx="${x}" cy="${e.y + 0.5}" r="${pr}" fill="${INK}"/><circle cx="${x - pr * 0.28}" cy="${e.y - pr * 0.29}" r="${pr * 0.22}" fill="${WHITE}"/>`
    })
    .join('')
}
/** kelopak mata atas (warna kulit): santai, mengantuk */
export const lidsSvg = (r: Rig) => {
  const lid = r.eyes.lid
  if (!lid) return ''
  return eyesOf(r)
    .map((e) => {
      const y = e.y - e.h + e.h * 2 * lid.amount
      return `<path d="M${e.x - e.w - 2} ${e.y - e.h - 2}H${e.x + e.w + 2}V${y - 1.5}Q${e.x} ${y + 3} ${e.x - e.w - 2} ${y - 1.5}Z" fill="${lid.color}"/>`
    })
    .join('')
}
export const happyEyes = (r: Rig) =>
  eyesOf(r)
    .map((e) => `<path d="M${e.x - e.w} ${e.y + 3}Q${e.x} ${e.y - e.h - 2} ${e.x + e.w} ${e.y + 3}" fill="none" stroke="${INK}" stroke-width="${Math.max(3.5, e.w * 0.42)}" stroke-linecap="round"/>`)
    .join('')
export const browsSvg = (r: Rig) =>
  r.brows
    ? [r.brows.l, r.brows.r]
        .map(([x, y, w, h, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M${-w/2} 1Q${-w/6} ${-h} ${w/2} 0Q${w/2+1} ${h/2} ${w/3} ${h/1.5}Q0 ${h/4} ${-w/3} ${h}Q${-w/2-1} ${h} ${-w/2} 1Z" fill="${r.brows!.color}"/>`)
        .join('')
    : ''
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
  const eyes = opts.happy ? happyEyes(r) : `${eyeWhite(r)}${pupils(r)}${lidsSvg(r)}`
  const face = `${eyes}${browsSvg(r)}${r.nose ?? ''}${opts.happy ? openMouthSvg(r) : smileSvg(r)}${r.over ?? ''}${r.glasses ?? ''}`
  const s = r.scale ?? 1
  const left = (r.armL.hold ?? '') + r.armL.html
  const right = (r.armR.hold ?? '') + r.armR.html
  const head = `${r.head.back ?? ''}${r.head.base}${face}${r.head.top ?? ''}${r.sway?.html ?? ''}`
  const posedHead = `<g transform="${r.head.placement}">${head}</g>`
  const torso = `${r.neck ?? ''}${r.body}`
  const figure = left + (r.rightArmInFront ? torso + posedHead + right : right + torso + posedHead)
  const body = opts.bust ? head : `${r.ground ?? ''}${r.back ?? ''}${r.legs}${figure}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opts.viewBox ?? '0 0 200 240'}">${opts.shadow === false ? '' : shadowSvg}${s === 1 ? body : `<g transform="translate(${100 * (1 - s)} ${232 * (1 - s)}) scale(${s})">${body}</g>`}</svg>`
}
