'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'

export function CtaSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section id="contact" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ y: imageY }}>
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=90"
          alt="Luxury hotel at dusk"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,6,4,0.7)] via-[rgba(6,6,4,0.6)] to-[rgba(6,6,4,0.88)]" />
      </motion.div>

      <div className="site-container relative z-10" style={{ paddingTop: '6rem', paddingBottom: '4rem' }}>
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <p className="font-mono text-[0.58rem] tracking-[0.35em] uppercase text-[var(--color-gold)] mb-6">
              Limited Spots Available
            </p>
          </FadeIn>
          <FadeIn delay={1}>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] font-light leading-[0.95] text-[var(--color-cream)] mb-6">
              Start earning more
              <br />
              <em className="not-italic text-[var(--color-gold)]">from your hotel.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={2}>
            <p className="font-body text-[0.85rem] text-[var(--color-mid)] leading-relaxed mb-12 max-w-md mx-auto">
              We only take on a small number of new properties each quarter so we can give each one proper attention.
              Submit your email and we&apos;ll get back to you within 48 hours.
            </p>
          </FadeIn>

          <FadeIn delay={3}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="py-6 px-8 border border-[var(--color-gold-dim)] bg-[rgba(196,169,126,0.07)]"
              >
                <p className="font-display text-xl font-light text-[var(--color-gold)] mb-1">Got it — we&apos;ll be in touch.</p>
                <p className="font-body text-[0.75rem] text-[var(--color-mid)]">Expect a reply within 48 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@hotel.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-[rgba(255,255,255,0.06)] border border-[var(--color-elevated)] text-[var(--color-cream)] placeholder-[var(--color-subtle)] px-5 py-3.5 text-[0.78rem] font-body font-light tracking-wide focus:outline-none focus:border-[var(--color-gold-dim)] transition-colors duration-300"
                />
                <Button variant="gold" size="md" type="submit">Get Started</Button>
              </form>
            )}
          </FadeIn>

          <FadeIn delay={4}>
            <div className="mt-7 flex flex-col items-center gap-2">
              <p className="font-mono text-[0.52rem] tracking-[0.18em] text-[var(--color-subtle)] uppercase">
                No contract · Reply within 48 hours · Limited spots each quarter
              </p>
              <p className="font-body text-[0.68rem] text-[var(--color-muted)]">
                Your information is never shared with competitors.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
