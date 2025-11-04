'use client'

import React from 'react'
import Button from './Button'

interface GenerateButtonProps {
  onClick: () => void
  isLoading?: boolean
  disabled?: boolean
}

export default function GenerateButton({
  onClick,
  isLoading = false,
  disabled = false,
}: GenerateButtonProps) {
  return (
    <Button
      size="lg"
      isLoading={isLoading}
      disabled={disabled || isLoading}
      onClick={onClick}
      className="w-full md:w-auto"
    >
      {isLoading ? 'Generating...' : 'Generate Prompt'}
    </Button>
  )
}
