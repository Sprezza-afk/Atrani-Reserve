'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FadeIn } from '@/components/ui/FadeIn'

const steps = [
  {
    number: '01',
    title: 'Set up in one afternoon.',
    body: 'Tell us about your property and who you compete with. We handle everything else. No technical setup, no waiting weeks — you\'re up and running the same day.',
    detail: 'Average setup time: 3.5 hours',
  },
  {
    number: '02',
    title: 'Your dashboard fills with live data.',
    body: 'Within hours, you can see what competitors are charging, how demand is trending, and where you have room to earn more. All from real bookings — not estimates.',
    detail: 'Data updates every 15 minutes',
  },
  {
    number: '03',
    title: "Get clear recommendations, not reports.",
    body: "We don't just show you numbers — we tell you what to do. Raise this rate. Fill this gap. Target this segment. Specific actions you can take today to increase revenue.",
    detail: 'Plain-English recommendations',
  },
]

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" style={{ backgroundColor: 'var(--color-deep)', paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="site-container site-inner">
        <div className="max-w-xl mb-24">
          <FadeIn>
            <p className="font-mono text-[0.58rem] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-5">How It Works</p>
          </FadeIn>
          <FadeIn delay={1}>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.05] text-[var(--color-cream)]">
              Set up today. Earning more by tomorrow.
            </h2>
          </FadeIn>
        </div>

        <div ref={ref} className="relative">
          <motion.div
            className="absolute left-[2.5rem] top-0 bottom-0 w-px bg-[var(--color-elevated)] hidden lg:block"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
          />

          <div className="divide-y divide-[var(--color-elevated)]">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="grid grid-cols-1 lg:grid-cols-[5rem_1fr_1fr] gap-8 lg:gap-16 py-14 relative"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative flex lg:justify-center pt-1">
                  <motion.div
                    className="w-5 h-5 rounded-full border border-[var(--color-gold)] bg-[var(--color-deep)] flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.2 + 0.4 }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" />
                  </motion.div>
                  <span className="font-mono text-[0.55rem] tracking-[0.2em] text-[var(--color-gold-dim)] ml-4 lg:ml-0 lg:absolute lg:left-8 lg:top-0 pt-0.5">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[clamp(1.4rem,2.5vw,2rem)] font-light text-[var(--color-cream)] mb-4 leading-[1.15]">
                    {step.title}
                  </h3>
                  <p className="font-body text-[0.8rem] text-[var(--color-subtle)] leading-relaxed">{step.body}</p>
                </div>

                <div className="flex lg:justify-end items-start">
                  <div className="inline-flex items-center gap-3 px-4 py-2.5 border border-[var(--color-elevated)] bg-[var(--color-surface)]">
                    <div className="w-1 h-1 rounded-full bg-[var(--color-gold)]" />
                    <span className="font-mono text-[0.55rem] tracking-[0.12em] text-[var(--color-mid)]">{step.detail}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
