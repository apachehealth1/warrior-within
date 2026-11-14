export function Mark({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#1c6a6e" />
      <circle cx="32" cy="32" r="24" fill="#e7f6f4" />
      <path
        d="M32 16c-2 4-6 6-6 10 0 2 1 3 2 4-4 1-7 5-7 9 0 6 5 10 11 10s11-4 11-10c0-4-3-8-7-9 1-1 2-2 2-4 0-4-4-6-6-10z"
        fill="#1c6a6e"
      />
      <path d="M24 30h16v3c0 6-3 10-8 10s-8-4-8-10z" fill="#e7f6f4" />
      <path d="M29 22h6l-1 6h-4z" fill="#e7f6f4" />
    </svg>
  );
}

export function Peaks({ className = "h-10 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 40" className={className} aria-hidden="true">
      <path
        d="M4 36 L22 8 L32 22 L44 6 L68 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M18 36 L28 20 L36 36" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function Phoenix({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 8c2 6 1 10-2 14 6-2 14-1 20 6-6 0-10 2-14 6 8 2 14 8 16 16-8-2-14-1-20 2 2 6 2 10 0 14-2-4-2-8 0-14-6-3-12-4-20-2 2-8 8-14 16-16-4-4-8-6-14-6 6-7 14-8 20-6-3-4-4-8-2-14z"
        fill="#163044"
      />
    </svg>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <div className={`text-center leading-none ${light ? "text-card" : "text-ink"}`}>
      <div className="font-display text-2xl font-semibold tracking-tight">Warrior</div>
      <div className="font-display text-2xl font-semibold tracking-tight">Within</div>
    </div>
  );
}
