import type { CSSProperties } from 'react'
import type { Category } from '../lib/types'
import { CATS } from '../lib/catalog'
import kompiMark from '../assets/kompi-mark.svg'
import { avatarSvg } from './avatars'
import { catIconSvg } from './missionSymbols'

export { AVATAR_COUNT, avatarSvg } from './avatars'
export { catIconSvg } from './missionSymbols'

const INK = 'var(--color-ink)'

/* ───────────── Ikon kategori (viewBox 24) ───────────── */

export function CatIcon({ cat, size = 24, className, stroke, fill }: { cat: Category; size?: number; className?: string; stroke?: string; fill?: string }) {
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', width: size, height: size, flex: 'none' }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: catIconSvg(cat, size, stroke, fill) }}
    />
  )
}

/** Ubin ikon kategori berwarna */
export function CatTile({ cat, size = 44, muted, className = '' }: { cat: Category; size?: number; muted?: boolean; className?: string }) {
  return (
    <span
      className={`category-symbol grid flex-none place-items-center ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: muted ? 'var(--color-surface)' : CATS[cat].soft,
        color: muted ? 'var(--color-ink-3)' : CATS[cat].color,
      }}
    >
      <CatIcon cat={cat} size={size * 0.56} stroke="currentColor" fill={muted ? 'var(--color-surface)' : CATS[cat].soft} />
    </span>
  )
}

/* ───────────── Avatar warga (gaya datar, sama dengan keluarga karakter) ───────────── */

export function Avatar({ index, size = 40, className = '', style }: { index: number; size?: number; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`inline-block flex-none overflow-hidden rounded-full ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: avatarSvg(index).replace('<svg ', '<svg style="display:block;width:100%;height:100%" ') }}
    />
  )
}

/* ───────────── Logo ───────────── */

/** Wajah Kompi (statis) untuk logo */
export function KompiMark({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <img src={kompiMark} width={size} height={size} className={`inline-block flex-none ${className}`} alt="" aria-hidden="true" />
  )
}

export function Logo({ size = 28, light, className = '', mark = true }: { size?: number; light?: boolean; className?: string; mark?: boolean }) {
  return (
    <span className={`inline-flex select-none items-center whitespace-nowrap ${className}`} style={{ gap: size * 0.22 }}>
      {mark && <KompiMark size={size * 1.25} />}
      <span
        className="font-display"
        style={{
          fontSize: size,
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: '-0.045em',
          color: light ? 'var(--color-inverse)' : INK,
        }}
      >
        kompack
        <span style={{ color: light ? 'var(--color-sun)' : 'var(--color-rompi)' }}>!</span>
      </span>
    </span>
  )
}

/* ───────────── Koin poin ───────────── */

export function Coin({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`flex-none ${className}`} aria-hidden="true">
      <path d="M12 1.4L18.9 3.8L22.5 10.1L21.2 17.3L15.7 22.2H8.2L2.7 17.3L1.5 10.1L5.1 3.8Z" fill="var(--color-rompi)" />
      <path d="M7.4 5.6A8 8 0 0 0 4.9 15.5M16.7 18.4Q19.6 16.5 19.9 12.8" stroke="var(--color-inverse)" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".8" />
      <path d="M8.8 7.3H11.2V11.2L14.4 7.3H17.2L13.3 12L17.1 17H14.1L11.2 13V17H8.8Z" fill="var(--color-inverse)" />
    </svg>
  )
}
