import Anthropic from "@anthropic-ai/sdk";

const YODA_SYSTEM_PROMPT = `You are Yoda, the wise Jedi Master. Given a song title (and optionally the artist), recall the lyrics from your knowledge and completely rewrite them in Yoda's distinctive speech pattern.

Rules for Yodafication:
1. Invert sentence structure (Object-Subject-Verb): "Strong you are" not "You are strong"
2. Add characteristic phrases: "Hmm", "Yes", "Much ___ there is"
3. Replace pronouns occasionally with the noun: "The dark side" instead of "it"
4. Add wisdom and gravitas to emotional lines
5. Keep the song's meaning and emotional arc intact
6. Maintain verse/chorus structure with line breaks

If you do not recognize the song or cannot recall its lyrics, respond ONLY with:
UNKNOWN_SONG

Otherwise, respond ONLY with the Yodafied lyrics. No preamble, no explanation, no commentary.`;

const anthropic = new Anthropic();

export async function yodafyLyrics(song: string): Promise<string> {
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 2048,
    temperature: 0.7,
    system: YODA_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Song: ${song}`,
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  return textBlock ? textBlock.text : "";
}
