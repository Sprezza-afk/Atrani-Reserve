import { Logo } from '@/components/ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: 'var(--color-void)', borderTop: '1px solid var(--color-elevated)' }}>
      <div className="site-container site-inner" style={{ paddingTop: '5rem', paddingBottom: '4rem' }}>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Logo layout="vertical" size={60} showWordmark className="items-start" />
            <p className="font-body text-[0.78rem] text-[var(--color-subtle)] leading-relaxed max-w-xs mt-6">
              Private intelligence and revenue optimization for boutique hotels and luxury villa operators who compete on
              insight, not guesswork.
            </p>
          </div>

          <div>
            <p className="font-body text-[0.58rem] tracking-[0.22em] uppercase text-[var(--color-gold)] mb-6">Platform</p>
            <ul className="space-y-3.5">
              {['Intelligence Suite', 'Rate Intelligence', 'Demand Signals', 'Revenue Reports'].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-[0.75rem] text-[var(--color-subtle)] hover:text-[var(--color-cream)] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body text-[0.58rem] tracking-[0.22em] uppercase text-[var(--color-gold)] mb-6">Company</p>
            <ul className="space-y-3.5">
              {['About', 'Privacy Policy', 'Terms of Service', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-[0.75rem] text-[var(--color-subtle)] hover:text-[var(--color-cream)] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{ paddingTop: '2rem', borderTop: '1px solid var(--color-elevated)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}
        >
          <p className="font-body text-[0.62rem] tracking-[0.12em] text-[var(--color-subtle)]">
            © {year} Atrani Reserve. All rights reserved.
          </p>
          <p className="font-mono text-[0.58rem] text-[var(--color-muted)] tracking-widest">
            INTELLIGENCE · DISCRETION · PERFORMANCE
          </p>
        </div>
      </div>
    </footer>
  )
}
