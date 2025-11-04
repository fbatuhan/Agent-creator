export interface GenerateRequest {
  userInput: string
}

export interface GenerateResponse {
  success: boolean
  prompt?: string
  error?: string
}
