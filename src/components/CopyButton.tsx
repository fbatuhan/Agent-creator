'use client'

import React, { useState } from 'react'
import Button from './Button'

interface CopyButtonProps {
  text: string
  label?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export default function CopyButton({
  text,
  label = 'Copy',
  variant = 'secondary',
  size = 'sm',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleCopy}
      title="Copy to clipboard"
    >
      {copied ? '✓ Copied!' : label}
    </Button>
  )
}
