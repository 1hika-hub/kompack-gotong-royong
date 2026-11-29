import type { CSSProperties } from 'react'
import type { Category } from '../lib/types'
import { CATS } from '../lib/catalog'
import kompiMark from '../assets/kompi-mark.svg'
import { avatarSvg } from './avatars'
import { catIconSvg, serviceIconSvg } from './missionSymbols'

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
      {muted || size < 30 ? (
        <CatIcon cat={cat} size={size * 0.62} stroke="currentColor" fill={muted ? 'var(--color-surface)' : CATS[cat].soft} />
      ) : (
        <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: serviceIconSvg(cat, size * 0.8) }} />
      )}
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
      <ellipse cx="12.7" cy="13" rx="10.5" ry="10.3" fill="var(--cat-sampah)" />
      <circle cx="11.8" cy="11.4" r="10.1" fill="var(--art-mango)" />
      <circle cx="11.8" cy="11.4" r="7.4" fill="var(--art-lemon)" />
      <path d="M7.8 6.7L10.2 6.3L10.9 10.4L13.7 5.8L16.8 5.3L13.3 11L17.7 15.2L14.5 15.8L11.5 12.8L12 16.3L9.4 16.7Z" fill="var(--cat-sampah)" />
    </svg>
  )
}
