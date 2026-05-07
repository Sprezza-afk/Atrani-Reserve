'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { fadeUpVariants } from '@/lib/utils'

interface FadeInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'in'
  once?: boolean
}

export function FadeIn({ children, className, delay = 0, direction = 'up', once = true }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, margin: '-80px' })

  const variants =
    direction === 'up'
      ? fadeUpVariants
      : {
          hidden: { opacity: 0 },
          visible: (i: number = 0) => ({
            opacity: 1,
            transition: { duration: 1.1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
          }),
        }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      custom={delay}
    >
      {children}
    </motion.div>
  )
}
