# Agent Prompt Creator

Transform your ideas into structured AI agent prompts using Google's Gemini API.

## Overview

Agent Prompt Creator is a modern web application that helps users create well-structured, concise prompts for AI agents. Users describe what they want their agent to do in natural language, and the application uses Google Gemini to generate a professional, actionable prompt.

## Features

✨ **Modern Minimalist Design** - Clean, intuitive interface built with TailwindCSS v4 and Material Design 3 principles

📝 **Smart Prompt Generation** - Uses Google Gemini to transform natural language descriptions into structured agent prompts

📋 **Example Prompts** - Pre-built examples help users understand what the tool can do

⚡ **Real-time Feedback** - Instant validation, loading states, and error handling

💾 **Export Options** - Download generated prompts as .txt or .md files

📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop devices

🎯 **Type-Safe** - Full TypeScript implementation with strict mode enabled

## Tech Stack

- **Frontend**: [Next.js 15.5](https://nextjs.org/) with React 19
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/) with Material Design 3 system
- **Language**: TypeScript (strict mode)
- **AI Integration**: [Google Gemini API](https://ai.google.dev/)
- **Deployment**: Optimized for [Vercel](https://vercel.com/)

## Project Structure

```
webapp/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles & design system
│   └── api/
│       └── generate/
│           └── route.ts         # Gemini API endpoint
│
├── src/
│   ├── components/              # React components
│   │   ├── Button.tsx
│   │   ├── Textarea.tsx
│   │   ├── Card.tsx
│   │   ├── CopyButton.tsx
│   │   ├── PromptInput.tsx
│   │   ├── GenerateButton.tsx
│   │   ├── LoadingState.tsx
│   │   ├── OutputDisplay.tsx
│   │   └── ExamplePrompts.tsx
│   │
│   ├── lib/                     # Utility functions
│   │   └── gemini.ts           # Gemini API client
│   │
│   ├── types/                   # TypeScript type definitions
│   │   └── api.ts
│   │
│   └── hooks/                   # Custom React hooks
│       └── use-generate.ts     # Prompt generation hook
│
├── public/                      # Static assets
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
└── .env.example                # Environment variables template
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Google Gemini API key (free tier available at [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd webapp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` and add your Google Gemini API key:

   ```
   GOOGLE_GEMINI_API_KEY=your_api_key_here
   ```

   Get your API key from: https://aistudio.google.com/app/apikey

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Describe your agent** - Type a detailed description of what you want your AI agent to do
2. **Or select an example** - Click one of the pre-built examples to get started
3. **Generate prompt** - Click the "Generate Prompt" button
4. **Review and export** - Copy the generated prompt or download it as .txt/.md

### Example Input

```
I need an agent that helps me refactor React components to use TypeScript strict mode.
The agent should identify type issues, suggest fixes, and provide examples of proper typing patterns.
```

### Example Output

The generated prompt will be a concise, well-structured instruction set ready to use with any AI model.

## API Rate Limits

**Free Tier (Default)**
- 5 requests per minute (RPM)
- 25 requests per day (RPD)
- 1 million token context window

For higher limits, upgrade to a paid plan on [Google AI Studio](https://aistudio.google.com/).

## Design System

The application uses a minimalist design system based on Material Design 3:

**Color Palette**
- **Neutral**: Used for typography and backgrounds (50-900 scale)
- **Accent**: Blue (used for CTAs and focus states)
- **Functional**: Green (success), Red (error), Amber (warning)

**Typography**
- **Headings**: 1.5rem to 4.5rem
- **Body**: 0.75rem to 1rem
- **System Font**: -apple-system, BlinkMacSystemFont, "Segoe UI"

**Spacing**
- 4px baseline grid
- Section spacing: 64px minimum
- Touch targets: 44x44px minimum

## Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

### Type Checking

TypeScript strict mode is enabled by default. All code must pass type checking:

```bash
npm run build
```

## Environment Variables

```env
# Google Gemini API Key (required)
GOOGLE_GEMINI_API_KEY=your_api_key_here
```

**Note**: The `.env.local` file is automatically excluded from version control (.gitignore).

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com/)
3. Add `GOOGLE_GEMINI_API_KEY` to environment variables in Vercel dashboard
4. Deploy

```bash
# Or deploy via CLI
npm install -g vercel
vercel
```

### Deploy to Other Platforms

This is a standard Next.js application and can be deployed to any Node.js-compatible platform:

- **AWS**: Use AWS Amplify or EC2
- **Google Cloud**: Use Cloud Run or App Engine
- **Azure**: Use App Service
- **Self-hosted**: Use any Node.js hosting

See [Next.js Deployment Documentation](https://nextjs.org/docs/deployment) for more details.

## Error Handling

The application handles common errors gracefully:

- **Invalid Input**: Clear validation messages
- **Rate Limiting**: User-friendly message with retry instructions
- **API Errors**: Detailed error messages for troubleshooting
- **Network Errors**: Automatic retry logic with exponential backoff

## Accessibility

- ✅ WCAG 2.1 AA compliance
- ✅ Keyboard navigation support
- ✅ Screen reader compatible
- ✅ Focus indicators on all interactive elements
- ✅ Color contrast ratio ≥ 4.5:1
- ✅ Touch targets ≥ 44x44px

## Performance

- **Optimized Bundle**: ~105KB First Load JS
- **Code Splitting**: Automatic via Next.js App Router
- **Lazy Loading**: Dynamic imports for non-critical components
- **Image Optimization**: Next.js Image component support
- **Font Optimization**: System fonts for instant rendering

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Troubleshooting

### "API Key not found" Error

Make sure you've created `.env.local` and added your Google Gemini API key:

```bash
cp .env.example .env.local
# Edit .env.local and add your API key
```

### Rate Limit Error

The free tier has a 5 requests/minute limit. Wait a moment and try again, or upgrade to a paid plan.

### Build Fails with TypeScript Errors

Ensure all TypeScript files pass strict mode checking:

```bash
npm run build  # This will show all type errors
```

### Styling Issues

If styles aren't loading:

1. Clear Next.js cache: `rm -rf .next`
2. Reinstall dependencies: `npm ci`
3. Run dev server: `npm run dev`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

- 📧 For questions, open an issue on GitHub
- 📚 Documentation: See this README and inline code comments
- 🐛 Bug reports: Use GitHub Issues

## Roadmap

Planned features for future releases:

- [ ] User authentication and saved prompts
- [ ] Prompt history and versioning
- [ ] Multiple language support
- [ ] Custom master prompts
- [ ] API endpoint for integration
- [ ] Dark mode support
- [ ] Advanced prompt editing
- [ ] Analytics dashboard

## Performance Metrics

Typical response times (on free tier):

- **Input Validation**: < 1ms
- **API Request**: 2-5 seconds (depending on request complexity)
- **Page Render**: < 100ms

## Credits

Built with:

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [Google Gemini API](https://ai.google.dev/)
- [Material Design 3](https://m3.material.io/)

---

**Version**: 0.1.0
**Last Updated**: November 2024
