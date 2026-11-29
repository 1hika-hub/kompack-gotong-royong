const tabs = {
  peta: {
    outline: 'M3 7.3L8.3 5.4L14.5 7L20.8 4.7V18.5L15 20.7L8.5 18.9L3 21Z',
    seams: 'M8.4 6V18.5M14.8 11.9V20.1',
    detail: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M15.8 1.3a3.9 3.9 0 0 1 3.9 3.9c0 2.6-3.9 6-3.9 6s-3.9-3.4-3.9-6a3.9 3.9 0 0 1 3.9-3.9Zm0 2.4a1.45 1.45 0 1 0 0 2.9a1.45 1.45 0 1 0 0-2.9Z" />,
  },
  pos: {
    outline: 'M3 7.6Q3 3.7 7.1 3.7H14Q17.7 3.7 17.7 7.2V11.8Q17.7 15.2 14.1 15.2H9L4 18.4V14Q3 13.2 3 11.5Z',
    seams: 'M10 17.7H15.6L20.8 20.4V16.9Q22 16 22 13.4V10.3Q22 7.9 20.3 7.3',
    detail: <path d="M7.3 8.2H13.4M7.3 11.3H10.8" />,
  },
  klasemen: {
    outline: 'M2.7 11.4H8.8V20.5H2.7ZM8.8 7.8H15.3V20.5H8.8ZM15.3 13.4H21.3V20.5H15.3Z',
    seams: '',
    detail: <path fill="currentColor" stroke="none" d="M12.1 1L13.3 3.2L15.8 3.7L14 5.5L14.1 6.7L12.1 5.9L10 6.7L10.3 5.3L8.6 3.7L11 3.2Z" />,
  },
  aku: {
    outline: 'M4 20.3Q4.4 14.2 12 14.2Q19.7 14.2 20 20.3Q12 22.4 4 20.3Z',
    seams: 'M16.1 7.2A4.1 4.3 0 1 1 7.9 7.2A4.1 4.3 0 1 1 16.1 7.2Z',
    detail: null,
  },
  periksa: {
    outline: 'M8.4 4.7H6.2Q3.8 4.7 3.8 7.1V18.9Q3.8 21.2 6.1 21.2H17.8Q20.2 21.2 20.2 18.8V7.1Q20.2 4.7 17.8 4.7H15.7',
    seams: 'M9 3.1H14.9L15.7 6.5H8.3Z',
    detail: <path d="M8.1 13L10.9 15.6L16.4 10.3" />,
  },
}

export type NavKind = keyof typeof tabs

export function NavArt({ kind, active, className }: { kind: NavKind; active: boolean; className: string }) {
  const { outline, seams, detail } = tabs[kind]
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.65} strokeLinecap="round" strokeLinejoin="round">
      <path d={outline} fill="currentColor" fillOpacity={active ? 0.22 : 0} />
      {seams && <path d={seams} />}
      {detail}
    </svg>
  )
}
