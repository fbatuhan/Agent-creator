'use client'

import { useState } from 'react'
import { GenerateRequest, GenerateResponse } from '@/types/api'

interface UseGenerateState {
  prompt: string
  loading: boolean
  error: string | null
}

export function useGenerate() {
  const [state, setState] = useState<UseGenerateState>({
    prompt: '',
    loading: false,
    error: null,
  })

  const generate = async (userInput: string) => {
    setState({ prompt: '', loading: true, error: null })

    try {
      const request: GenerateRequest = { userInput }

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })

      const data: GenerateResponse = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate prompt')
      }

      setState({
        prompt: data.prompt || '',
        loading: false,
        error: null,
      })
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred'

      setState({
        prompt: '',
        loading: false,
        error: errorMessage,
      })
    }
  }

  const reset = () => {
    setState({ prompt: '', loading: false, error: null })
  }

  return {
    ...state,
    generate,
    reset,
  }
}
