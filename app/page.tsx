'use client'

import { useState } from 'react'
import PromptInput from '@/components/PromptInput'
import GenerateButton from '@/components/GenerateButton'
import LoadingState from '@/components/LoadingState'
import OutputDisplay from '@/components/OutputDisplay'
import ExamplePrompts from '@/components/ExamplePrompts'
import { useGenerate } from '@/hooks/use-generate'

export default function Home() {
  const [userInput, setUserInput] = useState('')
  const { prompt, loading, error, generate } = useGenerate()

  const handleGenerate = async () => {
    if (!userInput.trim()) {
      alert('Please describe what your agent should do')
      return
    }
    await generate(userInput)
  }

  const handleExampleSelect = (examplePrompt: string) => {
    setUserInput(examplePrompt)
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto px-4 py-6 md:py-8 lg:max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-semibold text-neutral-900">
            Agent Prompt Creator
          </h1>
          <p className="mt-2 text-base text-neutral-600">
            Transform your ideas into structured AI agent prompts
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16 lg:max-w-4xl">
        <div className="space-y-8">
          {/* Input Section */}
          <section>
            <PromptInput
              value={userInput}
              onChange={setUserInput}
              disabled={loading}
            />
          </section>

          {/* Examples Section */}
          <section>
            <ExamplePrompts onSelect={handleExampleSelect} />
          </section>

          {/* Generate Button */}
          <section className="flex justify-center">
            <GenerateButton
              onClick={handleGenerate}
              isLoading={loading}
              disabled={!userInput.trim() || loading}
            />
          </section>

          {/* Error State */}
          {error && (
            <section className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700">{error}</p>
            </section>
          )}

          {/* Loading State */}
          <LoadingState isLoading={loading} />

          {/* Output Section */}
          {prompt && (
            <section>
              <OutputDisplay prompt={prompt} />
            </section>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white mt-16">
        <div className="container mx-auto px-4 py-6 text-center lg:max-w-4xl">
          <p className="text-sm text-neutral-500">
            Powered by Google Gemini • Made with Next.js and TailwindCSS
          </p>
        </div>
      </footer>
    </main>
  )
}
