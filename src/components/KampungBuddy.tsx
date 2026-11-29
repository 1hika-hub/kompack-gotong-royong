import { useEffect, useId, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { performances } from './castMotion'
import { motion, useReducedMotion, useSpring } from 'motion/react'
import {
  CHARACTERS,
  INK,
  MOUTH,
  RIGS,
  characterSvg,
  openMouthSvg,
  shadowSvg,
  smileSvg,
  type CharacterId,
  type Limb,
  type Rig,
} from './cast'

export { CHARACTERS, characterSvg, type CharacterId }
export type BuddyMood = 'hello' | 'thinking' | 'ready' | 'celebrate' | 'idle' | 'talk'

/** kompatibel dengan nama lama: maskot utama Kompi */
export const kompiSvg = (opts: { shadow?: boolean; viewBox?: string; bust?: boolean } = {}) => characterSvg('kompi', opts)

const Part = ({ html }: { html: string }) => <g dangerouslySetInnerHTML={{ __html: html }} />
const EASE = [0.22, 1, 0.36, 1] as const
// Pindahkan sendi ke (0,0) agar rotasi bebas dari ukuran gambar dan isi grup anak.
function Pivot({ x, y, children, ...motionProps }: { x: number; y: number; children: ReactNode } & ComponentProps<typeof motion.g>) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g {...motionProps} style={{ transformBox: 'view-box', originX: 0, originY: 0 }}>
        <g transform={`translate(${-x} ${-y})`}>{children}</g>
      </motion.g>
    </g>
  )
}

/* ── mata mengikuti jari / kursor (satu pendengar untuk semua karakter) ── */
const lookers = new Set<() => void>()
let pointer: { x: number; y: number; at: number } | null = null
let frame = 0
const onPointer = (e: PointerEvent) => {
  pointer = { x: e.clientX, y: e.clientY, at: Date.now() }
  if (!frame)
    frame = requestAnimationFrame(() => {
      frame = 0
      lookers.forEach((f) => f())
    })
}

function useLook(ref: RefObject<SVGGElement | null>, r: Rig, active: boolean, fixed: { x: number; y: number } | null) {
  const max = r.eyes.travel
  const x = useSpring(0, { stiffness: 260, damping: 22 })
  const y = useSpring(0, { stiffness: 260, damping: 22 })
  useEffect(() => {
    if (fixed) {
      x.set(fixed.x * max)
      y.set(fixed.y * max)
      return
    }
    if (!active) {
      x.set(0)
      y.set(0)
      return
    }
    const aim = () => {
      const el = ref.current
      if (!el || !pointer) return
      const matrix = el.getScreenCTM()
      if (!matrix || matrix.a * matrix.d === matrix.b * matrix.c) return
      const target = new DOMPoint(pointer.x, pointer.y).matrixTransform(matrix.inverse())
      const dx = target.x - r.eyes.x
      const dy = target.y - r.eyes.y
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d * Math.hypot(matrix.a, matrix.b) / 160)
      x.set((dx / d) * k * max)
      y.set((dy / d) * k * max * 0.8)
    }
    lookers.add(aim)
    if (lookers.size === 1) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      window.addEventListener('pointerdown', onPointer, { passive: true })
    }
    aim()
    // tanpa gerakan: sesekali melirik sendiri supaya tetap hidup
    const t = window.setInterval(() => {
      if (pointer && Date.now() - pointer.at < 4000) return
      const glance = Math.random()
      x.set(glance < 0.4 ? 0 : (Math.random() * 2 - 1) * max)
      y.set(glance < 0.4 ? 0 : (Math.random() * 1.2 - 0.6) * max)
    }, 2600)
    return () => {
      window.clearInterval(t)
      lookers.delete(aim)
      if (!lookers.size) {
        window.removeEventListener('pointermove', onPointer)
        window.removeEventListener('pointerdown', onPointer)
      }
    }
  }, [active, fixed?.x, fixed?.y, max, r, ref, x, y]) // eslint-disable-line react-hooks/exhaustive-deps
  return { x, y }
}

/**
 * Karakter beranimasi: napas, kedip, mata mengikuti jari, aksesori bergoyang.
 * `mood`: hello (melambai), talk (bicara), ready (melompat kecil), celebrate (girang), thinking (berpikir).
 */
export function Character({ who = 'kompi', mood: requestedMood = 'idle', className = '', look = true }: { who?: CharacterId; mood?: BuddyMood; className?: string; look?: boolean }) {
  const reduced = useReducedMotion()
  const still = !!reduced
  const eyeClip = useId()
  const r = RIGS[who]
  const performance = performances[who]
  const faceRef = useRef<SVGGElement>(null)
  const [finished, setFinished] = useState<BuddyMood | null>(null)
  useEffect(() => {
    setFinished(null)
    if (requestedMood === 'idle' || requestedMood === 'thinking') return
    const duration = { hello: 1800, talk: 1700, ready: 850, celebrate: 3000 }[requestedMood]
    const timer = window.setTimeout(() => setFinished(requestedMood), duration)
    return () => window.clearTimeout(timer)
  }, [requestedMood, who])
  const mood = finished === requestedMood ? 'idle' : requestedMood
  const idle = mood === 'idle' && !still
  const talking = mood === 'talk'
  const loop = { duration: performance.period, times: [0, 0.24, 0.52, 0.72, 1], repeat: Infinity, ease: 'easeInOut' as const }

  const happy = mood === 'celebrate'
  const open = mood === 'hello' || mood === 'ready' || mood === 'celebrate'
  const eyes = useLook(faceRef, r, look && !still && !happy, !still && mood === 'thinking' ? { x: -0.8, y: -0.8 } : null)

  const bodyAnim =
    still ? {}
    : mood === 'celebrate' ? { y: [0, -36, 0, -22, 0, 0], scaleY: [1, 1.05, 0.9, 1.04, 0.94, 1] }
    : mood === 'ready' ? { y: [0, -16, 0], scaleY: [1, 1.04, 0.93, 1] }
    : { y: 0, scaleY: 1 }
  const bodyT =
    mood === 'celebrate' ? { duration: 1.3, ease: EASE, repeat: 1, repeatDelay: 0.4 }
    : mood === 'ready' ? { duration: 0.7, ease: EASE }
    : { duration: 0.5, ease: EASE }
  const headAnim =
    still ? { rotate: 0 }
    : idle ? { rotate: performance.head }
    : mood === 'thinking' ? { rotate: -8 }
    : mood === 'hello' ? { rotate: [0, 6, -3, 5, 0] }
    : talking ? { rotate: [0, -3, 3, -2, 0] }
    : { rotate: 0 }

  const wave = performance.wave
  const greeting = [0, wave, wave * 0.55, wave, wave * 0.65, 0]
  const lift = r.wave === 'R' ? 1 : -1
  const freeArm =
    mood === 'hello' ? greeting
    : happy ? [0, wave, wave * 0.7, wave, 0]
    : mood === 'ready' ? [0, wave * 0.45, 0]
    : talking ? [0, wave * 0.3, wave * 0.1, wave * 0.25, 0]
    : 0
  const otherArm = happy ? [0, lift * 10, lift * 6, lift * 10, 0] : 0
  const armT = idle ? loop : { duration: mood === 'hello' || talking ? 1.65 : happy ? 1.6 : 0.6, ease: 'easeInOut' as const }
  const sc = r.scale ?? 1
  const browUp = !still && (mood === 'hello' || happy || mood === 'ready' || talking)

  const arm = (limb: Limb, side: 'L' | 'R') => {
    const working = side === 'L' ? performance.left : performance.right
    const rotation = still ? 0 : idle ? working : r.wave === side ? freeArm : otherArm
    return (
      <Pivot x={limb.px} y={limb.py} animate={{ rotate: rotation }} transition={armT}>
        {limb.hold && (limb.grip && performance.prop
          ? <Pivot x={limb.grip.x} y={limb.grip.y} animate={{ rotate: idle ? performance.prop : 0 }} transition={armT}><Part html={limb.hold} /></Pivot>
          : <Part html={limb.hold} />)}
        <Part html={limb.html} />
      </Pivot>
    )
  }

  return (
    <motion.svg data-mood={mood} style={{ '--cast-period': `${performance.period}s` } as CSSProperties} viewBox="0 0 200 240" className={`kampung-buddy character character--${who} ${className}`} aria-hidden="true" overflow="visible">
      <defs><clipPath id={eyeClip}><path d={r.eyes.opening} /></clipPath></defs>
      <Pivot x={100} y={230} animate={still ? {} : mood === 'celebrate' ? { scale: [1, 0.55, 1, 0.72, 1, 1] } : mood === 'ready' ? { scale: [1, 0.75, 1] } : { scale: 1 }} transition={bodyT}>
        <Part html={shadowSvg} />
      </Pivot>
      {r.ground && <Part html={r.ground} />}
      <Pivot x={performance.foot} y={232} animate={bodyAnim} transition={bodyT}>
        <g transform={sc === 1 ? undefined : `translate(${100 * (1 - sc)} ${232 * (1 - sc)}) scale(${sc})`}>
        <Pivot x={performance.foot} y={232}
          animate={idle ? { rotate: performance.lean, scaleY: [1, 0.989, 1.012, 1.006, 1] } : { rotate: 0, scaleY: 1 }}
          transition={idle ? loop : { duration: still ? 0 : 0.24 }}>
          {r.back && (r.backPivot
            ? <Pivot x={r.backPivot.x} y={r.backPivot.y} animate={{ rotate: still ? 0 : [0, 8, -7, -3, 0] }} transition={loop}><Part html={r.back} /></Pivot>
            : <Part html={r.back} />)}
          <Part html={r.legs} />
          {!r.leftArmInFront && arm(r.armL, 'L')}
          {!r.rightArmInFront && arm(r.armR, 'R')}
          {r.neck && <Part html={r.neck} />}
          {r.body && <Part html={r.body} />}
          <Pivot x={r.head.px} y={r.head.py} animate={headAnim} transition={idle ? loop : { duration: still ? 0 : mood === 'thinking' ? 0.5 : 1.4, ease: 'easeInOut' }}>
            <g ref={faceRef} transform={r.head.placement}>
              {r.head.back && <Part html={r.head.back} />}
              <Part html={r.head.base} />
              {happy ? (
                <Part html={r.eyes.closed} />
              ) : (
                <Pivot x={r.eyes.x} y={r.eyes.y} animate={still ? {} : { scaleY: [1, 1, 0.08, 1, 1] }} transition={{ duration: performance.period + 1.2, times: [0, 0.9, 0.93, 0.96, 1], repeat: Infinity }}>
                  <path d={r.eyes.opening} fill={r.eyes.fill} />
                  <g clipPath={`url(#${eyeClip})`}>
                    <motion.g style={{ x: eyes.x, y: eyes.y }}><Part html={r.eyes.gaze} /></motion.g>
                  </g>
                  <Part html={r.eyes.lids} />
                </Pivot>
              )}
              <motion.g animate={{ y: browUp ? -2 : mood === 'thinking' ? -1 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 16 }}>
                <Part html={r.eyes.brows} />
              </motion.g>
              {r.nose && <Part html={r.nose} />}
              {talking && !still ? (
                <Pivot x={r.mouth.x} y={r.mouth.y - 2} animate={{ scaleY: [0.25, 1, 0.35, 0.9, 0.3, 1, 0.25] }} transition={{ duration: 1.6, ease: 'easeInOut' }}>
                  <Part html={openMouthSvg(r, 0.9)} />
                </Pivot>
              ) : open ? (
                <Pivot x={r.mouth.x} y={r.mouth.y - 2} key={mood} initial={still ? false : { scaleY: 0.2 }} animate={{ scaleY: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }}>
                  <Part html={openMouthSvg(r, happy ? 1.25 : 1)} />
                </Pivot>
              ) : mood === 'thinking' ? (
                <ellipse cx={r.mouth.x + 4} cy={r.mouth.y + 3} rx={4} ry={4.6} fill={MOUTH} />
              ) : (
                <Part html={smileSvg(r)} />
              )}
              {r.over && <Part html={r.over} />}
              {r.glasses && <Part html={r.glasses} />}
              {r.head.top && <Part html={r.head.top} />}
              {r.sway && (
                <Pivot x={r.sway.px} y={r.sway.py}
                  animate={still ? {} : mood === 'celebrate' ? { rotate: [0, -r.sway.deg * 2, r.sway.deg * 2, 0] } : { rotate: [-r.sway.deg / 2, r.sway.deg / 2, -r.sway.deg / 2] }}
                  transition={mood === 'celebrate' ? { duration: 0.7, repeat: 2 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Part html={r.sway.html} />
                </Pivot>
              )}
            </g>
          </Pivot>
          {r.leftArmInFront && arm(r.armL, 'L')}
          {r.rightArmInFront && arm(r.armR, 'R')}
        </Pivot>
        </g>
      </Pivot>

      {mood === 'thinking' &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={156 + i * 13}
            cy={46 - i * 7}
            r={4 + i}
            fill={INK}
            initial={{ opacity: 0, scale: 0 }}
            animate={still ? { opacity: 0.5, scale: 1 } : { opacity: [0, 0.6, 0.6, 0], scale: [0, 1, 1, 0.6] }}
            transition={{ duration: 1.8, delay: i * 0.25, repeat: Infinity, repeatDelay: 0.4 }}
          />
        ))}
      {mood === 'celebrate' &&
        !still &&
        Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2
          const colors = ['#efad54', '#da7765', '#688fa4', '#429084', '#bc6474']
          return (
            <motion.path
              key={i}
              d="M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z"
              fill={colors[i % colors.length]}
              initial={{ x: 100, y: 120, scale: 0, opacity: 0 }}
              animate={{ x: 100 + Math.cos(a) * 104, y: 120 + Math.sin(a) * 100, scale: [0, 1.3, 0.8], opacity: [0, 1, 0], rotate: 120 }}
              transition={{ duration: 1.1, delay: 0.2 + i * 0.035, ease: EASE, repeat: 1, repeatDelay: 0.6 }}
            />
          )
        })}
    </motion.svg>
  )
}

const REACTIONS: BuddyMood[] = ['hello', 'celebrate', 'talk', 'ready']

/** Karakter yang bisa diketuk: tiap ketukan memberi reaksi berbeda. */
export function TapCharacter({
  who = 'kompi',
  intro = 'idle',
  react,
  className = '',
  label,
}: {
  who?: CharacterId
  intro?: BuddyMood
  react?: BuddyMood
  className?: string
  label?: string
}) {
  const [taps, setTaps] = useState(0)
  const mood = taps === 0 ? intro : (react ?? REACTIONS[(taps - 1) % REACTIONS.length])
  return (
    <motion.button
      type="button"
      className={`tap-char ${className}`}
      aria-label={label ?? `${CHARACTERS[who].name}, ${CHARACTERS[who].role}. Ketuk untuk menyapa.`}
      whileTap={{ scale: 0.92 }}
      onClick={() => {
        setTaps((n) => n + 1)
        navigator.vibrate?.(12)
      }}
    >
      <Character key={taps} who={who} mood={mood} />
    </motion.button>
  )
}

/** Gelembung saran dari karakter yang cocok dengan konteksnya. Karakter "bicara" saat gelembung muncul. */
export function BuddyTip({ who, children, className = '' }: { who: CharacterId; children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <div className={`buddy-tip ${className}`}>
      <TapCharacter who={who} intro="talk" className="buddy-tip-char" />
      <motion.div
        className="buddy-bubble"
        initial={reduced ? false : { opacity: 0, x: -10, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 22, delay: 0.1 }}
        style={{ transformOrigin: '0% 100%' }}
      >
        <p className="buddy-name">{CHARACTERS[who].name}</p>
        <div className="buddy-text">{children}</div>
      </motion.div>
    </div>
  )
}

/** Maskot utama (Kompi) — nama lama dipertahankan untuk komponen yang sudah memakainya */
export function KampungBuddy({ mood = 'idle', className = '' }: { mood?: BuddyMood; className?: string }) {
  return <Character who="kompi" mood={mood} className={className} />
}
