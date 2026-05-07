'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FadeIn } from '@/components/ui/FadeIn'

const testimonials = [
  {
    quote:
      'Our revenue is up 22% since we joined — not by discounting, but by finally knowing when to hold our rates and when to push. I wish we had this five years ago.',
    author: 'Isabella Marchetti',
    role: 'General Manager',
    property: 'Villa Terrace, Lake Como',
  },
  {
    quote:
      "We knew our rates were wrong. We just didn't know by how much, or why. Atrani shows us both — in real time. Now we adjust before our competitors even notice the shift.",
    author: 'Édouard Fontaine',
    role: 'Director of Revenue',
    property: 'Maison Lumière, Paris',
  },
  {
    quote:
      "Within three days of signing up, we found €1,800 a week we'd been leaving on the table for over a year. The platform pays for itself many times over.",
    author: 'Sophia Anagnos',
    role: 'Owner',
    property: 'Aura Suites, Santorini',
  },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  return (
    <section style={{ backgroundColor: 'var(--color-void)', paddingTop: '8rem', paddingBottom: '8rem', overflow: 'hidden' }}>
      <div className="site-container site-inner">
        <div className="max-w-xs mb-20">
          <FadeIn>
            <p className="font-mono text-[0.58rem] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-5">From Our Members</p>
          </FadeIn>
          <FadeIn delay={1}>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.05] text-[var(--color-cream)]">
              What hotel owners say.
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          <div className="flex flex-row lg:flex-col gap-2 lg:gap-1">
            {testimonials.map((t, i) => (
              <button
                key={i}
                className={`text-left transition-all duration-300 py-4 border-l-2 pl-4 ${
                  active === i ? 'border-[var(--color-gold)] opacity-100' : 'border-[var(--color-elevated)] opacity-40 hover:opacity-60'
                }`}
                onClick={() => setActive(i)}
              >
                <p className={`font-display text-[0.9rem] font-light ${active === i ? 'text-[var(--color-cream)]' : 'text-[var(--color-mid)]'}`}>
                  {t.author}
                </p>
                <p className="font-mono text-[0.5rem] tracking-wider text-[var(--color-subtle)] mt-0.5 hidden lg:block">{t.property}</p>
              </button>
            ))}
          </div>

          <div className="relative min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-6">
                  <span className="font-display text-[7rem] font-light leading-none text-[var(--color-gold)] opacity-20 select-none">
                    &ldquo;
                  </span>
                </div>
                <blockquote className="font-display text-[clamp(1.2rem,2.2vw,1.7rem)] font-light leading-[1.5] text-[var(--color-cream)] italic -mt-10">
                  {testimonials[active].quote}
                </blockquote>
                <div className="mt-16 flex items-center gap-5">
                  <div className="w-8 h-px bg-[var(--color-gold)] shrink-0" />
                  <div>
                    <div className="flex items-center gap-2.5 mb-0.5">
                      <p className="font-body text-[0.78rem] text-[var(--color-cream)]">{testimonials[active].author}</p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--color-gold-dim)] bg-[rgba(196,169,126,0.06)]">
                        <span className="w-1 h-1 rounded-full bg-[var(--color-gold)]" />
                        <span className="font-mono text-[0.42rem] tracking-[0.15em] text-[var(--color-gold-dim)] uppercase">Verified Partner</span>
                      </span>
                    </div>
                    <p className="font-mono text-[0.55rem] tracking-[0.15em] text-[var(--color-subtle)]">
                      {testimonials[active].role} · {testimonials[active].property}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
