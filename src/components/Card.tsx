import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
  onClick?: () => void
}

export default function Card({
  children,
  className,
  hoverable = false,
  onClick,
}: CardProps) {
  return (
    <div
      className={`
        bg-white
        border border-neutral-200
        rounded-lg
        shadow-sm
        ${hoverable ? 'cursor-pointer transition-all duration-200 hover:shadow-md hover:border-neutral-300' : ''}
        ${className || ''}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
