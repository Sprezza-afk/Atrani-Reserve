'use client'

import { motion, useScroll, useMotionValueEvent, useSpring } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

const links = [
  { label: 'Intelligence', href: '#intelligence' },
  { label: 'Experience', href: '#experience' },
  { label: 'Process', href: '#process' },
]

function NavLink({ link, active, index }: { link: { label: string; href: string }; active: boolean; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href={link.href}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.65 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'relative', textDecoration: 'none', display: 'inline-block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: active || hovered ? 'var(--color-gold)' : 'var(--color-cream)',
          transition: 'color 0.3s ease',
          display: 'block',
          paddingBottom: '4px',
        }}
      >
        {link.label}
      </span>
      <motion.span
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: '1px',
          backgroundColor: 'var(--color-gold)',
          originX: 0,
        }}
        animate={{ width: active || hovered ? '100%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.a>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { scrollY, scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, { stiffness: 300, damping: 40 })

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 60)
  })

  useEffect(() => {
    const ids = ['intelligence', 'experience', 'process']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection('#' + entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: scrolled ? 'rgba(6, 6, 4, 0.98)' : 'rgba(6, 6, 4, 0.75)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        boxShadow: scrolled
          ? '0 0 0 1px rgba(196,169,126,0.35), 0 12px 48px rgba(0,0,0,0.6)'
          : '0 0 0 1px rgba(196,169,126,0.22), 0 4px 24px rgba(0,0,0,0.4)',
        transition: 'background-color 0.5s ease, box-shadow 0.5s ease',
      }}
      initial={{ opacity: 0, y: -28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="site-container"
        style={{ height: '6.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        {/* Logo */}
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#" aria-label="Atrani Reserve" style={{ display: 'flex' }}>
            <Logo layout="horizontal" size={64} showWordmark />
          </a>
        </motion.div>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center" style={{ gap: '2.75rem' }}>
          {links.map((link, i) => (
            <NavLink key={link.href} link={link} active={activeSection === link.href} index={i} />
          ))}
        </div>

        {/* CTA group */}
        <motion.div
          className="hidden lg:flex items-center"
          style={{ gap: '1.5rem' }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#contact"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-mid)',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-cream)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-mid)')}
          >
            Sign In
          </a>
          <Button variant="gold" size="sm" href="#contact">
            Request Access
          </Button>
        </motion.div>

        {/* Mobile hamburger */}
        <motion.button
          className="lg:hidden"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '5px' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              style={{ display: 'block', width: '22px', height: '1px', backgroundColor: 'var(--color-cream)', transformOrigin: 'center' }}
              animate={
                menuOpen
                  ? i === 0 ? { rotate: 45, y: 6 } : i === 1 ? { opacity: 0, scaleX: 0 } : { rotate: -45, y: -6 }
                  : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </motion.button>
      </div>

      {/* Scroll progress bar */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          backgroundColor: 'var(--color-gold)',
          scaleX: progressScale,
          originX: 0,
        }}
      />

      {/* Mobile menu */}
      <motion.div
        className="lg:hidden"
        style={{ overflow: 'hidden', backgroundColor: 'rgba(6, 6, 4, 0.98)', borderTop: '1px solid rgba(196,169,126,0.12)' }}
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="site-container">
          {links.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: activeSection === link.href ? 'var(--color-gold)' : 'var(--color-mid)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : -12 }}
              transition={{ duration: 0.4, delay: menuOpen ? i * 0.07 : 0, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </motion.a>
          ))}
          <motion.div
            style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(196,169,126,0.1)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: menuOpen ? 1 : 0 }}
            transition={{ delay: menuOpen ? 0.25 : 0 }}
          >
            <Button variant="gold" size="sm" href="#contact" className="w-full">
              Request Access
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </motion.nav>
  )
}
