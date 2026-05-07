'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ scale }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
        >
          <source
            src="https://videos.pexels.com/video-files/2795405/2795405-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,6,4,0.55)] via-[rgba(6,6,4,0.3)] to-[rgba(6,6,4,0.85)]" />
        <div className="absolute inset-0 bg-[rgba(6,6,4,0.15)]" />
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto px-8"
        style={{ y: textY, opacity }}
      >
        <motion.p
          className="font-mono text-[0.6rem] tracking-[0.35em] uppercase text-[var(--color-gold)] mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Revenue Intelligence for Luxury Hotels
        </motion.p>

        <motion.h1
          className="font-display text-[clamp(3rem,8vw,7rem)] font-light leading-[1.1] tracking-[-0.01em] text-[var(--color-cream)] mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Know more than
          <br />
          <em className="text-[var(--color-gold)] not-italic">your competition.</em>
        </motion.h1>

        <motion.p
          className="font-body text-[clamp(0.85rem,1.5vw,1rem)] font-light text-[var(--color-mid)] max-w-xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          See what your competitors are charging, when demand is rising, and exactly where you're leaving money on the table — updated every 15 minutes.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Button variant="gold" size="lg" href="#contact">
            Request Access
          </Button>
          <Button variant="ghost" size="lg" href="#intelligence">
            See how it works &rarr;
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-[var(--color-gold)] to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originY: 0 }}
        />
        <p className="font-mono text-[0.5rem] tracking-[0.3em] uppercase text-[var(--color-subtle)]">Scroll</p>
      </motion.div>
    </section>
  )
}
