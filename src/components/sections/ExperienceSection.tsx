'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { FadeIn } from '@/components/ui/FadeIn'

const panels = [
  {
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=90',
    label: 'Watch your competitors',
    title: 'Know when they change their prices.',
    body: 'See every rate change, discount, and availability shift across your competitive set the moment it happens — so you always know where you stand and can respond fast.',
    stat: '340+',
    statLabel: 'data points tracked per property, every day',
  },
  {
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=90',
    label: 'Price smarter',
    title: 'Charge the right rate every night.',
    body: 'We look at upcoming bookings, local events, and what competitors are doing to tell you exactly what to charge — per room, per night — so you never leave money on the table.',
    stat: '18%',
    statLabel: 'average revenue increase after 90 days',
  },
  {
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=90',
    label: 'Get found first',
    title: 'More guests discover you directly.',
    body: 'We help your property appear higher in searches, strengthen your direct booking channel, and reduce your dependence on OTAs — so more revenue stays in your pocket.',
    stat: '3×',
    statLabel: 'more direct bookings on average',
  },
]

function ParallaxPanel({ panel, index }: { panel: (typeof panels)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const isReversed = index % 2 === 1

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[720px]">
      <div className={`relative overflow-hidden ${isReversed ? 'lg:order-2' : ''}`}>
        <motion.div className="absolute inset-0 w-full h-[120%] -top-[10%]" style={{ y: imageY }}>
          <Image src={panel.image} alt={panel.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-[rgba(6,6,4,0.15)]" />
        </motion.div>
      </div>

      <div
        className={`bg-[var(--color-surface)] flex flex-col justify-center py-28 lg:py-32 ${isReversed ? 'lg:order-1' : ''}`}
        style={{ paddingLeft: 'clamp(2rem, 5vw, 5rem)', paddingRight: 'clamp(2rem, 5vw, 5rem)' }}
      >
        <FadeIn>
          <p className="font-mono text-[0.55rem] tracking-[0.28em] uppercase text-[var(--color-gold)] mb-6">{panel.label}</p>
        </FadeIn>
        <FadeIn delay={1}>
          <h3 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-[1.1] text-[var(--color-cream)] mb-6">
            {panel.title}
          </h3>
        </FadeIn>
        <FadeIn delay={2}>
          <p className="font-body text-[0.82rem] text-[var(--color-subtle)] leading-relaxed mb-10 max-w-md">{panel.body}</p>
        </FadeIn>
        <FadeIn delay={3}>
          <div className="flex items-end gap-5 pt-8 border-t border-[var(--color-elevated)]">
            <span className="font-display text-[4rem] font-light leading-none text-[var(--color-gold)]">{panel.stat}</span>
            <span className="font-body text-[0.72rem] text-[var(--color-subtle)] pb-1.5 max-w-[130px] leading-snug">{panel.statLabel}</span>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" style={{ backgroundColor: 'var(--color-void)' }}>
      <div style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="site-container site-inner">
          <div className="max-w-lg mb-20">
            <FadeIn>
              <p className="font-mono text-[0.58rem] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-5">
                How It Helps You
              </p>
            </FadeIn>
            <FadeIn delay={1}>
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-light leading-[1.05] text-[var(--color-cream)]">
                Everything a hotel owner actually needs to know.
              </h2>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="divide-y divide-[var(--color-elevated)]">
        {panels.map((panel, i) => (
          <ParallaxPanel key={panel.label} panel={panel} index={i} />
        ))}
      </div>
    </section>
  )
}
