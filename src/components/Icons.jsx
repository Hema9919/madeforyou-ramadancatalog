const PATHS = {
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.2-1.3h.01',
  facebook: 'M14 21v-8h3l.5-4H14V7.2c0-1.1.4-1.7 1.8-1.7h1.9V2.200C17 2.100 16 2 14.900 2 12 2 10 3.800 10 6.800V9H7v4h3v8Z',
  tiktok: 'M14 3v11.5a4 4 0 1 1-4-4M14 3c.4 2.8 2.200 4.600 5 5',
}

export function SocialIcon({ id, className = 'size-4' }) {
  const filled = id === 'facebook'
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[id]} />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-2.950.77.79-2.870-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.25-.12-1.470-.72-1.700-.8-.23-.09-.4-.12-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.12-1.040-.38-2-1.220-.74-.66-1.230-1.470-1.380-1.720-.14-.25-.02-.38.11-.5l.37-.44c.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44l-.77-1.840c-.2-.48-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.070s.89 2.400 1.010 2.560c.12.17 1.750 2.670 4.240 3.740.59.26 1.050.41 1.410.52.6.19 1.130.16 1.560.1.48-.07 1.470-.6 1.670-1.180.21-.58.21-1.070.15-1.180-.06-.11-.23-.17-.48-.3Z" />
    </svg>
  )
}

export function SocialLinks({ items, className }) {
  return (
    <ul className="flex items-center gap-2">
      {items.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
            className={`grid size-8 place-items-center rounded-full transition hover:-translate-y-0.5 hover:bg-gold hover:text-navy ${className}`}>
            <SocialIcon id={s.id} />
          </a>
        </li>
      ))}
    </ul>
  )
}
