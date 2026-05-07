import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const
export const LUXURY_EASE_IN = [0.7, 0, 0.84, 0] as const

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: i * 0.12,
      ease: LUXURY_EASE,
    },
  }),
}

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: {
      duration: 1.1,
      delay: i * 0.1,
      ease: LUXURY_EASE,
    },
  }),
}
