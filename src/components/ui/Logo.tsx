import { cn } from '@/lib/utils'

interface LogoProps {
  color?: string
  size?: number
  showWordmark?: boolean
  layout?: 'vertical' | 'horizontal' | 'mark-only'
  className?: string
}

/**
 * Atrani Reserve crest mark — viewBox 0 0 130 168
 *
 * Elements (outside → in, top → bottom):
 *   Crown ornament  — three rising spires above the oval
 *   Outer oval      — main escutcheon boundary
 *   Inner oval      — hairline decorative ring
 *   Side terminals  — small diamonds at 3 & 9 o'clock
 *   Horizon triptych— three stacked rules at the crown (sea / coast abstraction)
 *   A letterform    — serif capital with extended crossbar
 *   Diamond finial  — ornamental diamond + flanking dashes below the A
 *   Arc base        — thin arc closing the interior at the base
 */
function CrestMark({ color, size }: { color: string; size: number }) {
  const w = Math.round(size * (130 / 168))
  return (
    <svg
      width={w}
      height={size}
      viewBox="0 0 130 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ── Crown ornament (above oval) ─────────────────────── */}
      {/* centre spire */}
      <line x1="65" y1="5" x2="65" y2="15" stroke={color} strokeWidth="0.9" />
      {/* left spire */}
      <line x1="53" y1="8" x2="53" y2="16" stroke={color} strokeWidth="0.6" />
      {/* right spire */}
      <line x1="77" y1="8" x2="77" y2="16" stroke={color} strokeWidth="0.6" />
      {/* crown base rule connecting all three */}
      <line x1="50" y1="16" x2="80" y2="16" stroke={color} strokeWidth="0.45" />

      {/* ── Outer escutcheon oval ───────────────────────────── */}
      <ellipse cx="65" cy="90" rx="54" ry="70" stroke={color} strokeWidth="0.9" />
      {/* ── Inner decorative ring ───────────────────────────── */}
      <ellipse cx="65" cy="90" rx="48.5" ry="64.5" stroke={color} strokeWidth="0.25" opacity="0.5" />

      {/* ── Side terminals — small diamonds at equator (y=90) ─ */}
      {/* left diamond: centred at (11, 90) */}
      <path d="M11 87 L14 90 L11 93 L8 90 Z" stroke={color} strokeWidth="0.6" />
      {/* right diamond: centred at (119, 90) */}
      <path d="M119 87 L122 90 L119 93 L116 90 Z" stroke={color} strokeWidth="0.6" />

      {/* ── Horizon triptych (inside oval crown) ────────────── */}
      <line x1="47" y1="34" x2="83" y2="34" stroke={color} strokeWidth="0.75" />
      <line x1="51" y1="38.5" x2="79" y2="38.5" stroke={color} strokeWidth="0.5" />
      <line x1="55" y1="43" x2="75" y2="43" stroke={color} strokeWidth="0.28" />

      {/* ── A letterform ────────────────────────────────────── */}
      {/*  apex (65, 52)  left-foot (40, 116)  right-foot (90, 116)
          height = 64
          crossbar y = 80: t = 28/64 = 0.4375
            x_left  = 65 + (40-65)×0.4375 = 65 − 10.9 = 54.1 → extended to 49
            x_right = 65 + (90-65)×0.4375 = 65 + 10.9 = 75.9 → extended to 81       */}
      <line x1="65" y1="52" x2="40" y2="116" stroke={color} strokeWidth="2" strokeLinecap="butt" />
      <line x1="65" y1="52" x2="90" y2="116" stroke={color} strokeWidth="2" strokeLinecap="butt" />
      <line x1="49" y1="80" x2="81" y2="80" stroke={color} strokeWidth="0.95" />
      {/* left foot serif */}
      <line x1="32" y1="116" x2="48" y2="116" stroke={color} strokeWidth="1.8" />
      {/* right foot serif */}
      <line x1="82" y1="116" x2="98" y2="116" stroke={color} strokeWidth="1.8" />
      {/* apex serif */}
      <line x1="60.5" y1="52" x2="69.5" y2="52" stroke={color} strokeWidth="1.1" />

      {/* ── Diamond finial ──────────────────────────────────── */}
      <path d="M65 124 L69.5 130 L65 136 L60.5 130 Z" stroke={color} strokeWidth="0.7" />
      {/* flanking dashes */}
      <line x1="47" y1="130" x2="56" y2="130" stroke={color} strokeWidth="0.5" />
      <line x1="74" y1="130" x2="83" y2="130" stroke={color} strokeWidth="0.5" />

      {/* ── Arc base (closes the interior, bottom of oval) ──── */}
      <path d="M46 148 Q65 155 84 148" stroke={color} strokeWidth="0.45" fill="none" />
    </svg>
  )
}

export function Logo({
  color = '#C4A97E',
  size = 60,
  showWordmark = true,
  layout = 'vertical',
  className,
}: LogoProps) {
  if (layout === 'mark-only') {
    return <CrestMark color={color} size={size} />
  }

  if (layout === 'horizontal') {
    return (
      <div className={cn('flex items-center', className)} style={{ gap: '1rem' }}>
        <CrestMark color={color} size={size} />
        {showWordmark && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.24em',
                fontSize: '1rem',
                color,
                fontWeight: 300,
                lineHeight: 1,
              }}
            >
              ATRANI
            </span>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                letterSpacing: '0.32em',
                fontSize: '0.5rem',
                color: color + 'B0',
                fontWeight: 400,
                lineHeight: 1,
              }}
            >
              RESERVE
            </span>
          </div>
        )}
      </div>
    )
  }

  // Vertical layout
  return (
    <div className={cn('flex flex-col items-center', className)}>
      <CrestMark color={color} size={size} />
      {showWordmark && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1rem', gap: '3px' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.3em',
              fontSize: '0.85rem',
              color,
              fontWeight: 300,
            }}
          >
            ATRANI
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.38em',
              fontSize: '0.46rem',
              color: color + 'A0',
              fontWeight: 400,
            }}
          >
            RESERVE
          </span>
        </div>
      )}
    </div>
  )
}
