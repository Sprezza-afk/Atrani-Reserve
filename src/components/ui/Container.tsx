import { type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  style?: CSSProperties
  as?: 'div' | 'section' | 'article'
}

const containerStyle: CSSProperties = {
  width: '100%',
  maxWidth: '1200px',
  marginLeft: 'auto',
  marginRight: 'auto',
  paddingLeft: 'clamp(1.5rem, 7vw, 7rem)',
  paddingRight: 'clamp(1.5rem, 7vw, 7rem)',
}

export function Container({ children, className, style, as: Tag = 'div' }: ContainerProps) {
  return (
    <Tag className={cn(className)} style={{ ...containerStyle, ...style }}>
      {children}
    </Tag>
  )
}
