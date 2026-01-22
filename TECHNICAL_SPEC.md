# TECHNICAL_SPEC.md - Yodafy Project

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                           VERCEL                                    │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                     Next.js Application                       │  │
│  │                                                               │  │
│  │   ┌─────────────────────┐      ┌─────────────────────────┐    │  │
│  │   │   Client (React)    │      │   Server (API Route)    │    │  │
│  │   │                     │      │                         │    │  │
│  │   │ - Search input      │ POST │ - Rate limiting         │    │  │
│  │   │ - Submit button     │─────▶│ - Input validation      │    │  │
│  │   │ - Lyrics display    │      │ - Claude API call       │    │  │
│  │   │ - Loading states    │◀─────│ - Error handling        │    │  │
│  │   │ - Error handling    │ JSON │                         │    │  │
│  │   └─────────────────────┘      └───────────┬─────────────┘    │  │
│  │                                            │                  │  │
│  └────────────────────────────────────────────┼──────────────────┘  │
│                                               │                     │
└───────────────────────────────────────────────┼─────────────────────┘
                                                │
                                                ▼
                                    ┌───────────────────────┐
                                    │    Anthropic API      │
                                    │   (Claude Haiku 3.5)  │
                                    └───────────────────────┘
```

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | 14.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.x |
| API Client | Anthropic SDK | Latest |
| Rate Limiting | Upstash Ratelimit | Latest |
| Hosting | Vercel | Free tier |

## Project Structure

```
yodafy/
├── app/
│   ├── api/
│   │   └── yodafy/
│   │       └── route.ts        # API endpoint for Claude
│   ├── layout.tsx              # Root layout with fonts/metadata
│   ├── page.tsx                # Main (only) page
│   └── globals.css             # Tailwind + custom styles
├── components/
│   ├── SearchForm.tsx          # Input + button
│   ├── LyricsDisplay.tsx       # Yodafied lyrics output
│   ├── LoadingState.tsx        # Loading spinner/animation
│   └── YodaImage.tsx           # Yoda PNG with styling
├── lib/
│   ├── anthropic.ts            # Claude API helper
│   └── ratelimit.ts            # Rate limiting setup
├── public/
│   └── yoda.png                # User-provided Yoda image
├── .env.local                  # API keys (not committed)
├── .env.example                # Template for env vars
├── tailwind.config.ts          # Tailwind configuration
├── package.json
└── README.md
```

## Design System

### Color Palette

```css
:root {
  --color-bg-primary: #0a0a0a;      /* Deep space black */
  --color-bg-secondary: #1e293b;    /* Dark slate (cards) */
  --color-primary: #4ade80;         /* Yoda green */
  --color-accent: #facc15;          /* Lightsaber gold */
  --color-text: #e2e8f0;            /* Soft white */
  --color-text-muted: #94a3b8;      /* Muted gray */
  --color-error: #f87171;           /* Error red */
}
```

### Tailwind Config Additions

```javascript
theme: {
  extend: {
    colors: {
      'yoda-green': '#4ade80',
      'saber-gold': '#facc15',
      'space-black': '#0a0a0a',
      'dark-slate': '#1e293b',
    },
    fontFamily: {
      // Consider a slightly sci-fi but readable font
      sans: ['Inter', 'system-ui', 'sans-serif'],
    },
  },
}
```

### Typography

- Headings: Bold, slightly larger, can use accent color
- Body text: Regular weight, good line-height for lyrics readability
- Lyrics display: Slightly stylized, possibly with subtle text shadow

## API Specification

### Endpoint: POST /api/yodafy

#### Request

```typescript
interface YodafyRequest {
  song: string;  // Song title, optionally with artist
}
```

**Example:**
```json
{
  "song": "Bohemian Rhapsody by Queen"
}
```

#### Response (Success)

```typescript
interface YodafyResponse {
  success: true;
  lyrics: string;  // Yodafied lyrics
}
```

**Example:**
```json
{
  "success": true,
  "lyrics": "Mama, just killed a man, I have.\nAgainst his head, put a gun, I did.\nPulled my trigger, now dead he is.\nMama, life had just begun, it had.\nBut now gone and thrown it all away, I have.\n\nMama, ooh...\nMean to make you cry, I did not.\nBack again this time tomorrow, if I am not,\nCarry on, carry on, you must.\nAs if nothing really matters, hmm."
}
```

#### Response (Error)

```typescript
interface YodafyErrorResponse {
  success: false;
  error: string;  // Human-readable error message
}
```

**Example (unknown song):**
```json
{
  "success": false,
  "error": "Know this song, I do not. Another song, try you must."
}
```

**Example (rate limited):**
```json
{
  "success": false,
  "error": "Too many requests, you have made. Wait a moment, you must."
}
```

#### Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad request (missing/invalid song) |
| 429 | Rate limited |
| 500 | Server error (API failure) |

## Claude API Integration

### Model Selection

**Claude 3.5 Haiku** (`claude-3-5-haiku-latest`)
- Fast response times (~1-2 seconds)
- Cost-effective (~$0.001-0.003 per request)
- Sufficient for creative text transformation

### System Prompt

```
You are Yoda, the wise Jedi Master. Given a song title (and optionally the artist), recall the lyrics from your knowledge and completely rewrite them in Yoda's distinctive speech pattern.

Rules for Yodafication:
1. Invert sentence structure (Object-Subject-Verb): "Strong you are" not "You are strong"
2. Add characteristic phrases: "Hmm", "Yes", "Much ___ there is"
3. Replace pronouns occasionally with the noun: "The dark side" instead of "it"
4. Add wisdom and gravitas to emotional lines
5. Keep the song's meaning and emotional arc intact
6. Maintain verse/chorus structure with line breaks

If you do not recognize the song or cannot recall its lyrics, respond ONLY with:
UNKNOWN_SONG

Otherwise, respond ONLY with the Yodafied lyrics. No preamble, no explanation, no commentary.
```

### API Call Parameters

```typescript
{
  model: "claude-3-5-haiku-latest",
  max_tokens: 2048,
  temperature: 0.7,  // Some creativity for varied Yoda-isms
  messages: [
    {
      role: "user",
      content: `Song: ${songInput}`
    }
  ],
  system: YODA_SYSTEM_PROMPT
}
```

## Rate Limiting

Using Upstash Redis for serverless-friendly rate limiting.

### Configuration

```typescript
const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "1 m"),  // 10 requests per minute
  analytics: true,
});
```

### Implementation

```typescript
const ip = request.headers.get("x-forwarded-for") ?? "127.0.0.1";
const { success, remaining } = await ratelimit.limit(ip);

if (!success) {
  return Response.json(
    { success: false, error: "Too many requests, you have made. Wait a moment, you must." },
    { status: 429, headers: { "X-RateLimit-Remaining": remaining.toString() } }
  );
}
```

## Environment Variables

### Required

```bash
# .env.local
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx

# For rate limiting (Upstash)
UPSTASH_REDIS_REST_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxxx
```

### .env.example (committed to repo)

```bash
# Anthropic API Key - get from console.anthropic.com
ANTHROPIC_API_KEY=

# Upstash Redis - get from console.upstash.com (free tier available)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

## Component Specifications

### SearchForm.tsx

- Input field: text type, placeholder "Enter a song (e.g., 'Imagine by John Lennon')"
- Submit button: "Yodafy" with disabled state during loading
- Form submission triggers API call
- Enter key submits form
- Clear button or ability to modify search

### LyricsDisplay.tsx

- Displays Yodafied lyrics with preserved line breaks
- Styled container with subtle border/background
- Fade-in animation on new results
- Empty state when no search performed yet

### LoadingState.tsx

- Centered spinner or pulsing animation
- Optional: Yoda-themed loading text ("Transforming lyrics, I am...")
- Replaces lyrics display area during loading

### YodaImage.tsx

- Renders user-provided yoda.png
- Positioned decoratively (suggestion: bottom-right or floating)
- Subtle CSS effects: drop shadow, slight glow, optional float animation
- Responsive sizing

## Error Handling

### Client-Side

1. Empty input: Prevent submission, show inline validation
2. API error: Display error message in lyrics area with retry option
3. Network error: Show friendly message with retry option

### Server-Side

1. Missing API key: Log error, return 500 with generic message
2. Claude API failure: Return 500 with Yoda-style error
3. Rate limit exceeded: Return 429 with Yoda-style message
4. Unknown song: Return 200 with UNKNOWN_SONG indicator (handle gracefully)

## Performance Considerations

1. **API Response Caching**: Consider caching popular songs (future enhancement)
2. **Streaming**: Could stream Claude response for longer lyrics (V2)
3. **Image Optimization**: Use Next.js Image component for yoda.png
4. **Bundle Size**: Keep dependencies minimal

## Security Checklist

- [x] API key in environment variable only
- [x] API key never sent to client
- [x] Input validation on server
- [x] Rate limiting per IP
- [x] No sensitive data in responses
- [x] HTTPS enforced (Vercel default)

## Deployment

### Vercel Setup

1. Connect GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy (automatic on push to main)

### Required Vercel Environment Variables

- `ANTHROPIC_API_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

## Testing Checklist

- [ ] Search for popular song returns Yodafied lyrics
- [ ] Search for unknown song shows friendly error
- [ ] Empty search prevented
- [ ] Loading state displays during API call
- [ ] Rate limiting works (test with 11 rapid requests)
- [ ] Mobile layout looks correct
- [ ] Desktop layout looks correct
- [ ] Yoda image displays correctly
- [ ] Error states display correctly
