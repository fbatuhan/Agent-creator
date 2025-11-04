'use client'

import Card from './Card'

const EXAMPLE_PROMPTS = [
  {
    title: 'React TypeScript Refactor',
    description: 'Agent to help refactor React components to TypeScript strict mode',
    prompt: 'I need an agent that helps me refactor React components to use TypeScript strict mode. The agent should identify type issues, suggest fixes, and provide examples of proper typing patterns.',
  },
  {
    title: 'Code Documentation',
    description: 'Agent that generates comprehensive documentation for code',
    prompt: 'Create an agent that automatically generates comprehensive documentation for JavaScript/TypeScript functions and classes. It should analyze function signatures, return types, and create detailed docstrings with examples.',
  },
  {
    title: 'Performance Optimizer',
    description: 'Agent to analyze and optimize code performance',
    prompt: 'Build an agent that analyzes code for performance bottlenecks and suggests optimizations. It should identify inefficient patterns, recommend best practices, and provide before/after comparisons.',
  },
  {
    title: 'Testing Generator',
    description: 'Agent to generate unit tests for existing code',
    prompt: 'I need an agent that generates comprehensive unit tests for existing code. The agent should analyze function behavior, create test cases covering edge cases, and follow testing best practices.',
  },
]

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void
}

export default function ExamplePrompts({ onSelect }: ExamplePromptsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-neutral-700">
        Try an example:
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {EXAMPLE_PROMPTS.map((example) => (
          <Card
            key={example.title}
            hoverable
            onClick={() => onSelect(example.prompt)}
            className="p-4 cursor-pointer"
          >
            <h4 className="font-medium text-neutral-900 text-sm">
              {example.title}
            </h4>
            <p className="text-xs text-neutral-600 mt-1">
              {example.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  )
}
