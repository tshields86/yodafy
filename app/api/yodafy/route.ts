import { NextRequest, NextResponse } from "next/server";
import { yodafyLyrics } from "@/lib/anthropic";
import { checkRateLimit } from "@/lib/ratelimit";

const MAX_SONG_LENGTH = 200;

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "127.0.0.1";
    const { success, remaining } = await checkRateLimit(ip);

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests, you have made. Wait a moment, you must.",
        },
        {
          status: 429,
          headers: { "X-RateLimit-Remaining": remaining.toString() },
        }
      );
    }

    const body = await request.json();
    const { song } = body;

    if (!song || typeof song !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: "A song title, you must provide.",
        },
        { status: 400 }
      );
    }

    const trimmedSong = song.trim();

    if (trimmedSong.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Empty, the song title cannot be.",
        },
        { status: 400 }
      );
    }

    if (trimmedSong.length > MAX_SONG_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          error: `Too long, the song title is. ${MAX_SONG_LENGTH} characters maximum, it must be.`,
        },
        { status: 400 }
      );
    }

    const lyrics = await yodafyLyrics(trimmedSong);

    if (lyrics === "UNKNOWN_SONG" || lyrics.trim() === "UNKNOWN_SONG") {
      return NextResponse.json({
        success: false,
        error: "Know this song, I do not. Another song, try you must.",
      });
    }

    return NextResponse.json({
      success: true,
      lyrics,
    });
  } catch (error) {
    console.error("Yodafy API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "A disturbance in the Force, there is. Try again later, you must.",
      },
      { status: 500 }
    );
  }
}
