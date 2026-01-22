# Yodafy

Transform song lyrics into Yoda's distinctive speech pattern. A fun, Star Wars-themed web application built with Next.js.

## Features

- Enter any song title to get Yodafied lyrics
- Yoda-style speech pattern transformation powered by Claude AI
- Dark, Star Wars-themed UI with custom animations
- Rate limiting to prevent abuse
- Fully responsive design
- Accessible with ARIA labels and keyboard navigation

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI**: Anthropic Claude API (claude-3-5-haiku)
- **Rate Limiting**: Upstash Redis
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))
- Upstash Redis account (optional, for rate limiting - [console.upstash.com](https://console.upstash.com))

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd yodafy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

4. Add your API keys to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   UPSTASH_REDIS_REST_URL=your_upstash_url (optional)
   UPSTASH_REDIS_REST_TOKEN=your_upstash_token (optional)
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a song title in the search box (e.g., "Bohemian Rhapsody by Queen")
2. Click "Yodafy" or press Enter
3. Read the lyrics transformed into Yoda's speech pattern

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy

## Project Structure

```
yodafy/
├── app/
│   ├── api/yodafy/route.ts    # API endpoint
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Main page
│   └── globals.css            # Global styles
├── components/
│   ├── SearchForm.tsx         # Search input component
│   ├── LyricsDisplay.tsx      # Lyrics output component
│   ├── LoadingState.tsx       # Loading indicator
│   └── YodaImage.tsx          # Yoda image decoration
├── lib/
│   ├── anthropic.ts           # Claude API helper
│   └── ratelimit.ts           # Rate limiting setup
└── public/
    └── yoda.png               # Yoda image
```

## License

MIT
