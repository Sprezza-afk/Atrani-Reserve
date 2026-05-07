'use client'

import { motion, useInView, animate, useMotionValue, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { FadeIn } from '@/components/ui/FadeIn'

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1] })
    return controls.stop
  }, [isInView, count, value])
  return <span ref={ref}><motion.span>{rounded}</motion.span>{suffix}</span>
}

const competitors = [
  { name: 'Hotel du Cap-Eden-Roc', rate: 88, bar: 88 },
  { name: 'Villa La Coste', rate: 74, bar: 74 },
  { name: 'Borgo Egnazia', rate: 61, bar: 61 },
  { name: 'Your Property', rate: 92, bar: 92, highlight: true },
]

function RatePulseCard() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} className="bg-[var(--color-surface)] border border-[var(--color-elevated)] p-10 flex flex-col gap-6 hover:border-[var(--color-gold-dim)] transition-colors duration-500" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
      <div>
        <p className="font-mono text-[0.55rem] tracking-[0.25em] uppercase text-[var(--color-gold)] mb-2">Competitor Rates</p>
        <p className="font-display text-2xl font-light text-[var(--color-cream)]">What others are charging</p>
      </div>
      <div className="space-y-4">
        {competitors.map((comp, i) => (
          <div key={comp.name} className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className={`font-body text-[0.65rem] ${comp.highlight ? 'text-[var(--color-gold)]' : 'text-[var(--color-subtle)]'}`}>{comp.name}</span>
              <span className={`font-mono text-[0.65rem] ${comp.highlight ? 'text-[var(--color-gold)]' : 'text-[var(--color-mid)]'}`}>{comp.rate}%</span>
            </div>
            <div className="h-px bg-[var(--color-elevated)] relative overflow-hidden">
              <motion.div className={`absolute left-0 top-0 h-full ${comp.highlight ? 'bg-[var(--color-gold)]' : 'bg-[var(--color-muted)]'}`} initial={{ width: '0%' }} animate={isInView ? { width: `${comp.bar}%` } : { width: '0%' }} transition={{ duration: 1.2, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }} />
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-[0.5rem] tracking-[0.12em] text-[var(--color-muted)] mt-auto text-right">Updated 4 min ago · 12 sources</p>
    </motion.div>
  )
}

function DemandCard() {
  return (
    <motion.div className="bg-[var(--color-surface)] border border-[var(--color-elevated)] p-10 flex flex-col gap-6 hover:border-[var(--color-gold-dim)] transition-colors duration-500" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
      <div>
        <p className="font-mono text-[0.55rem] tracking-[0.25em] uppercase text-[var(--color-gold)] mb-2">Bookings Ahead</p>
        <p className="font-display text-2xl font-light text-[var(--color-cream)]">How full you&apos;ll be</p>
      </div>
      <div className="flex items-end gap-6">
        <div>
          <p className="font-display text-[4.5rem] font-light leading-none text-[var(--color-cream)]"><AnimatedNumber value={94} suffix="%" /></p>
          <p className="font-body text-[0.65rem] text-[var(--color-subtle)] mt-2">Projected occupancy, next 14 days</p>
        </div>
        <div className="pb-2">
          <div className="flex items-center gap-2 mb-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /><span className="font-mono text-[0.6rem] text-emerald-400">+11pts vs last month</span></div>
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" /><span className="font-mono text-[0.6rem] text-[var(--color-gold)]">Peak season incoming</span></div>
        </div>
      </div>
      <div className="flex gap-1 items-end h-14">
        {[42, 55, 61, 68, 74, 79, 85, 88, 91, 94, 92, 94].map((v, i) => (
          <motion.div key={i} className="flex-1 bg-[var(--color-gold-dim)] rounded-sm opacity-70" style={{ height: `${v}%` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }} />
        ))}
      </div>
      <p className="font-mono text-[0.5rem] tracking-[0.12em] text-[var(--color-muted)] mt-auto text-right">Demand model · Real-time data</p>
    </motion.div>
  )
}

function RevenueCard() {
  return (
    <motion.div className="bg-[var(--color-surface)] border border-[var(--color-elevated)] p-10 flex flex-col gap-6 hover:border-[var(--color-gold-dim)] transition-colors duration-500" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
      <div>
        <p className="font-mono text-[0.55rem] tracking-[0.25em] uppercase text-[var(--color-gold)] mb-2">Money Left on the Table</p>
        <p className="font-display text-2xl font-light text-[var(--color-cream)]">This week&apos;s missed revenue</p>
      </div>
      <div>
        <p className="font-display text-[4rem] font-light leading-none text-[var(--color-cream)]">+€<AnimatedNumber value={2840} /></p>
        <p className="font-body text-[0.65rem] text-[var(--color-subtle)] mt-2">Revenue you could have earned this week</p>
      </div>
      <div className="space-y-3">
        {[{ label: 'Repricing 3 midweek slots', value: '+€1,200' }, { label: 'Upgrade upsell opportunity', value: '+€840' }, { label: 'Extended stay conversion', value: '+€800' }].map((item) => (
          <div key={item.label} className="flex justify-between items-center py-2.5 border-b border-[var(--color-elevated)]">
            <span className="font-body text-[0.68rem] text-[var(--color-mid)]">{item.label}</span>
            <span className="font-mono text-[0.65rem] text-emerald-400">{item.value}</span>
          </div>
        ))}
      </div>
      <p className="font-mono text-[0.5rem] tracking-[0.12em] text-[var(--color-muted)] mt-auto text-right">Analysis updated daily</p>
    </motion.div>
  )
}

export function IntelligenceSection() {
  return (
    <section
      id="intelligence"
      style={{ backgroundColor: 'var(--color-deep)', paddingTop: '8rem', paddingBottom: '8rem' }}
    >
      <div className="site-container site-inner">
        <div style={{ maxWidth: '42rem', marginBottom: '5rem' }}>
          <FadeIn>
            <p className="font-mono text-[0.58rem] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-5">What You Get</p>
          </FadeIn>
          <FadeIn delay={1}>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.0] text-[var(--color-cream)] mb-6">
              Three dashboards.<br />Every answer<br /><em className="not-italic text-[var(--color-gold)]">you actually need.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={2}>
            <p className="font-body text-[0.85rem] text-[var(--color-subtle)] leading-relaxed">
              Track what competitors are charging, see how full your hotel will be, and get a weekly breakdown of revenue you&apos;re missing out on.
            </p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <RatePulseCard />
          <DemandCard />
          <RevenueCard />
        </div>
      </div>
    </section>
  )
}
