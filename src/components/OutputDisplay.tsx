'use client'

import React, { useState } from 'react'
import Card from './Card'
import CopyButton from './CopyButton'
import Button from './Button'

interface OutputDisplayProps {
  prompt: string
}

export default function OutputDisplay({ prompt }: OutputDisplayProps) {
  const [downloadFormat, setDownloadFormat] = useState<'txt' | 'md'>('txt')

  if (!prompt) return null

  const handleDownload = (format: 'txt' | 'md') => {
    const element = document.createElement('a')
    const file = new Blob([prompt], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `agent-prompt.${format}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-neutral-900">
          Generated Prompt
        </h2>
        <div className="flex gap-2">
          <CopyButton text={prompt} label="Copy" size="sm" />
          <div className="flex gap-1">
            <Button
              variant={downloadFormat === 'txt' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setDownloadFormat('txt')}
            >
              .txt
            </Button>
            <Button
              variant={downloadFormat === 'md' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setDownloadFormat('md')}
            >
              .md
            </Button>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleDownload(downloadFormat)}
          >
            Download
          </Button>
        </div>
      </div>

      <Card className="relative">
        <div className="p-6 bg-neutral-50 border-l-4 border-blue-500">
          <pre className="text-sm text-neutral-800 font-mono leading-relaxed whitespace-pre-wrap break-words">
            {prompt}
          </pre>
        </div>
      </Card>
    </div>
  )
}
