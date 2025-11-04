import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = process.env.GOOGLE_GEMINI_API_KEY

if (!apiKey) {
  throw new Error('GOOGLE_GEMINI_API_KEY environment variable is not set')
}

const genAI = new GoogleGenerativeAI(apiKey)

export async function generatePrompt(userInput: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const masterPrompt = `You are an expert AI prompt engineer specializing in creating concise, effective instructions for AI agents.

Given a user's description of what they want their agent to do, create a well-structured prompt that:
- Clearly defines the task and objectives
- Specifies any constraints or requirements
- Includes relevant context and examples if helpful
- Is as SHORT and CONCISE as possible while being complete and clear
- Uses direct, actionable language
- Avoids redundancy and unnecessary verbosity

Output format: Plain text, formatted for clarity and readability. Ready to copy and use immediately.

Focus on brevity and clarity. Every word should serve a specific purpose.`

    const fullPrompt = `${masterPrompt}

USER REQUEST:
${userInput}`

    const result = await model.generateContent(fullPrompt)
    const response = await result.response
    return response.text()
  } catch (error: any) {
    console.error('Gemini API Error:', error)

    // Handle specific error types
    if (error.status === 429) {
      throw new Error('Rate limit exceeded. Please try again later.')
    }

    if (error.message?.includes('API key')) {
      throw new Error('Invalid API key. Please check your GOOGLE_GEMINI_API_KEY.')
    }

    throw new Error(
      error.message || 'Failed to generate prompt. Please try again.'
    )
  }
}
