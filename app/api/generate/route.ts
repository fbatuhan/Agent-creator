import { NextRequest, NextResponse } from 'next/server'
import { generatePrompt } from '@/lib/gemini'
import { GenerateRequest, GenerateResponse } from '@/types/api'

export async function POST(request: NextRequest): Promise<NextResponse<GenerateResponse>> {
  try {
    // Parse request body
    const body: GenerateRequest = await request.json()
    const { userInput } = body

    // Validate input
    if (!userInput || typeof userInput !== 'string') {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid input. Please provide a non-empty user input.',
        },
        { status: 400 }
      )
    }

    if (userInput.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Input cannot be empty. Please describe what your agent should do.',
        },
        { status: 400 }
      )
    }

    // Generate prompt using Gemini
    const generatedPrompt = await generatePrompt(userInput)

    return NextResponse.json({
      success: true,
      prompt: generatedPrompt,
    })
  } catch (error: any) {
    console.error('API Error:', error)

    // Handle rate limiting
    if (error.message?.includes('Rate limit')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded. The API has received too many requests. Please try again later.',
        },
        { status: 429 }
      )
    }

    // Handle API key errors
    if (error.message?.includes('API key')) {
      return NextResponse.json(
        {
          success: false,
          error: 'API configuration error. Please contact the administrator.',
        },
        { status: 500 }
      )
    }

    // Generic error
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to generate prompt. Please try again.',
      },
      { status: 500 }
    )
  }
}
