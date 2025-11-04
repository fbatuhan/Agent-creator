'use client'

import Card from './Card'

interface LoadingStateProps {
  isLoading: boolean
}

export default function LoadingState({ isLoading }: LoadingStateProps) {
  if (!isLoading) return null

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Bouncing dots animation */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          <span className="text-sm text-neutral-600 ml-2">
            Generating your prompt...
          </span>
        </div>

        {/* Skeleton lines */}
        <div className="space-y-3 animate-pulse">
          <div className="h-3 bg-neutral-200 rounded w-3/4"></div>
          <div className="h-3 bg-neutral-200 rounded w-full"></div>
          <div className="h-3 bg-neutral-200 rounded w-5/6"></div>
          <div className="h-3 bg-neutral-200 rounded w-full"></div>
          <div className="h-3 bg-neutral-200 rounded w-2/3"></div>
        </div>
      </div>
    </Card>
  )
}
