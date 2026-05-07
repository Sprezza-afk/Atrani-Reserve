'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'gold' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  href?: string
  type?: 'button' | 'submit'
}

export function Button({
  children,
  variant = 'gold',
  size = 'md',
  className,
  onClick,
  href,
  type = 'button',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center tracking-[0.15em] uppercase font-body font-light transition-all duration-500 cursor-pointer'

  const variants = {
    gold: 'bg-[var(--color-gold)] text-[var(--color-void)] hover:bg-[var(--color-gold-light)]',
    outline:
      'border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-void)]',
    ghost: 'text-[var(--color-cream)] hover:text-[var(--color-gold)] underline underline-offset-4',
  }

  const sizes = {
    sm: 'px-6 py-2.5 text-[0.65rem]',
    md: 'px-9 py-3.5 text-[0.7rem]',
    lg: 'px-12 py-4 text-[0.75rem]',
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  const MotionComponent = motion.button

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <MotionComponent
      type={type}
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </MotionComponent>
  )
}
