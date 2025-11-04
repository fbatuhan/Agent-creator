'use client'

import React, { useState } from 'react'
import Textarea from './Textarea'

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export default function PromptInput({
  value,
  onChange,
  disabled = false,
}: PromptInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value)
  }

  return (
    <div className="w-full">
      <Textarea
        id="prompt-input"
        label="Describe your agent"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        rows={10}
        placeholder="E.g., I need an agent that helps me refactor React components to use TypeScript strict mode. Include context about what transformations are needed and what patterns to follow."
        helperText="Be specific about what you want your agent to do. Include context, requirements, and expected behavior."
      />
    </div>
  )
}
