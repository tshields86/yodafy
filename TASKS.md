# TASK.md - Yodafy Project

## Project Overview

Build "Yodafy" - a single-page web application that transforms song lyrics into Yoda's speech pattern. Users enter a song title (and optionally artist), and the app returns the lyrics rewritten in Yoda's inverted, wise syntax.

## Goals

1. Create a fun, visually appealing Star Wars/Yoda-themed experience
2. Allow users to search for any song and receive Yodafied lyrics
3. Deploy as a free, publicly accessible site on Vercel

## User Flow

1. User lands on the page and sees a Yoda-themed interface with a search input
2. User types a song name (e.g., "Bohemian Rhapsody by Queen")
3. User clicks "Yodafy" button (or presses Enter)
4. Loading state displays while API processes
5. Yodafied lyrics appear on screen in a styled display area
6. User can search for another song

---

## Phases of Work

### Phase 1: Project Initialization

**Goal:** Set up the project foundation with all dependencies and configuration.

#### 1.1 Create Next.js Project
- Initialize Next.js 14 with TypeScript, Tailwind, ESLint, App Router
- Command: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"`
- Verify project runs with `npm run dev`
- **Commit: "Initialize Next.js project with TypeScript and Tailwind"**

#### 1.2 Install Dependencies
- Install Anthropic SDK: `@anthropic-ai/sdk`
- Install rate limiting: `@upstash/ratelimit` and `@upstash/redis`
- **Commit: "Add Anthropic SDK and Upstash dependencies"**

#### 1.3 Configure Environment
- Create `.env.example` with placeholder variables
- Create `.gitignore` entry for `.env.local`
- **Commit: "Add environment variable template"**

#### 1.4 Configure Tailwind Theme
- Add custom colors: yoda-green, saber-gold, space-black, dark-slate
- Update `tailwind.config.ts` with extended theme
- **Commit: "Configure Tailwind with Star Wars color palette"**

---

### Phase 2: Backend API Development

**Goal:** Build the secure server-side API that handles Yodafication.

#### 2.1 Create Anthropic Helper
- Create `/lib/anthropic.ts`
- Define Yoda system prompt
- Create function to call Claude Haiku 3.5
- Handle API response and errors
- **Commit: "Add Anthropic API helper with Yoda prompt"**

#### 2.2 Create Rate Limiting Helper
- Create `/lib/ratelimit.ts`
- Configure Upstash rate limiter (10 requests/minute)
- Make rate limiting optional for local development (graceful fallback)
- **Commit: "Add rate limiting utility with Upstash"**

#### 2.3 Build API Route
- Create `/app/api/yodafy/route.ts`
- Implement POST handler
- Add input validation (non-empty string, max 200 chars)
- Integrate rate limiting check
- Call Anthropic helper
- Handle UNKNOWN_SONG response from Claude
- Return consistent JSON response format
- **Commit: "Implement /api/yodafy endpoint"**

#### 2.4 Test API Route
- Test with curl or API client
- Verify successful response for known song
- Verify error response for unknown song
- Verify rate limiting works (if env vars set)
- **Commit: "Add API route error handling improvements"** (if needed)

---

### Phase 3: UI Components

**Goal:** Build all reusable React components.

#### 3.1 Create SearchForm Component
- Create `/components/SearchForm.tsx`
- Text input with placeholder: "Enter a song (e.g., 'Imagine by John Lennon')"
- Submit button labeled "Yodafy"
- Handle form submission via onSubmit prop
- Disable input and button during loading state
- Style with Tailwind matching theme
- **Commit: "Add SearchForm component"**

#### 3.2 Create LyricsDisplay Component
- Create `/components/LyricsDisplay.tsx`
- Accept lyrics string as prop
- Preserve whitespace and line breaks (whitespace-pre-wrap)
- Styled container with dark-slate background
- Empty state: subtle prompt text before first search
- Error state: display error message with appropriate styling
- **Commit: "Add LyricsDisplay component"**

#### 3.3 Create LoadingState Component
- Create `/components/LoadingState.tsx`
- Yoda-themed loading indicator (spinner or pulsing dots)
- Loading text: "Transforming lyrics, I am..."
- Centered layout
- **Commit: "Add LoadingState component"**

#### 3.4 Create YodaImage Component
- Create `/components/YodaImage.tsx`
- Use Next.js Image component for `/yoda.png`
- Decorative positioning (fixed or absolute, bottom-right suggested)
- Add subtle effects: drop shadow, optional glow
- Responsive sizing (smaller on mobile)
- Handle missing image gracefully (don't crash if file missing)
- **Commit: "Add YodaImage component"**

---

### Phase 4: Main Page Assembly

**Goal:** Compose all components into the final page with state management.

#### 4.1 Update Global Styles
- Modify `/app/globals.css`
- Set dark background color on body
- Add any custom utility classes needed
- Ensure smooth scrolling and base typography
- **Commit: "Update global styles with dark theme"**

#### 4.2 Update Root Layout
- Modify `/app/layout.tsx`
- Set metadata: title "Yodafy - Transform Lyrics into Yoda's Wisdom"
- Set metadata: description for SEO
- Configure fonts (Inter or similar)
- **Commit: "Update layout with metadata and fonts"**

#### 4.3 Build Main Page
- Modify `/app/page.tsx`
- Create state: lyrics, isLoading, error
- Create handleSubmit function that calls /api/yodafy
- Compose layout:
  - Header with title and tagline
  - SearchForm component
  - Conditional rendering: LoadingState OR LyricsDisplay
  - YodaImage component
- Center content with max-width container
- Responsive padding and spacing
- **Commit: "Build main page with all components"**

#### 4.4 Connect Everything
- Wire up form submission to API call
- Handle loading states
- Handle success and error responses
- Test full flow end-to-end
- **Commit: "Connect page state to API"**

---

### Phase 5: Polish and Finalization

**Goal:** Refine the experience, handle edge cases, and prepare for deployment.

#### 5.1 Add Animations and Transitions
- Fade-in animation for lyrics appearing
- Smooth transitions on button hover states
- Loading state transitions
- **Commit: "Add UI animations and transitions"**

#### 5.2 Improve Error Handling
- Add try-catch around API calls
- Display user-friendly error messages
- Add retry capability on error
- Handle network failures gracefully
- **Commit: "Improve error handling and user feedback"**

#### 5.3 Responsive Design Review
- Test on mobile viewport (375px)
- Test on tablet viewport (768px)
- Test on desktop viewport (1280px)
- Adjust spacing, font sizes, image positioning as needed
- **Commit: "Refine responsive design"**

#### 5.4 Accessibility Check
- Ensure proper heading hierarchy
- Add aria-labels where needed
- Verify keyboard navigation works
- Check color contrast ratios
- **Commit: "Improve accessibility"**

#### 5.5 Create README
- Create `README.md` with:
  - Project description
  - Setup instructions
  - Environment variables needed
  - How to run locally
  - How to deploy to Vercel
- **Commit: "Add README with setup instructions"**

#### 5.6 Final Review and Cleanup
- Remove any console.logs
- Remove unused imports
- Verify TypeScript has no errors
- Run `npm run build` to check for issues
- **Commit: "Final cleanup and build verification"**

---

## Acceptance Criteria

### Must Have (V1)

- [ ] Single page Next.js application
- [ ] Responsive design (mobile + desktop)
- [ ] Search input for song title/artist
- [ ] "Yodafy" submit button
- [ ] Loading state during API call
- [ ] Display area for Yodafied lyrics
- [ ] Error handling for unknown songs or API failures
- [ ] Yoda PNG image displayed on page
- [ ] Star Wars color palette (greens, golds, dark backgrounds)
- [ ] Secure API route (key not exposed to client)
- [ ] Rate limiting (10 requests/minute per IP)
- [ ] Deployed to Vercel

### Nice to Have (V2 - Future)

- [ ] Text-to-speech with Yoda-like voice
- [ ] Share button (copy to clipboard or social)
- [ ] History of recent Yodafied songs
- [ ] Dark/light mode toggle
- [ ] Animated Yoda image (subtle float or glow)

## Out of Scope (V1)

- User accounts / authentication
- Database storage
- Original lyrics display
- Music playback
- Multiple language support

## Success Metrics

- Page loads in under 2 seconds
- API response returns in under 5 seconds
- Works on Chrome, Firefox, Safari (latest versions)
- Mobile-friendly (passes basic responsive checks)
