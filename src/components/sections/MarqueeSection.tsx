'use client'

import { motion } from 'framer-motion'

const items = [
  'Rate Intelligence',
  '·',
  'Demand Forecasting',
  '·',
  'Competitor Monitoring',
  '·',
  'Revenue Optimization',
  '·',
  'AI Visibility Tracking',
  '·',
  'Market Positioning',
  '·',
  'Occupancy Intelligence',
  '·',
  'Pricing Signals',
  '·',
]

export function MarqueeSection() {
  const text = [...items, ...items]

  return (
    <div className="relative overflow-hidden py-5 border-y border-[var(--color-elevated)] bg-[var(--color-deep)]">
      <div
        className="absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: 'linear-gradient(to right, var(--color-deep), transparent)' }}
      />
      <div
        className="absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: 'linear-gradient(to left, var(--color-deep), transparent)' }}
      />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {text.map((item, i) => (
          <span
            key={i}
            className={
              item === '·'
                ? 'font-mono text-[var(--color-gold)] mx-6 text-xs'
                : 'font-body text-[0.6rem] tracking-[0.22em] uppercase text-[var(--color-subtle)] mx-0'
            }
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
