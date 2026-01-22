"use client";

import { useState } from "react";
import { SearchForm } from "@/components/SearchForm";
import { LyricsDisplay } from "@/components/LyricsDisplay";
import { LoadingState } from "@/components/LoadingState";
import { YodaImage } from "@/components/YodaImage";

export default function Home() {
  const [lyrics, setLyrics] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSong, setLastSong] = useState<string>("");

  const handleSearch = async (song: string) => {
    setLastSong(song);
    setIsLoading(true);
    setError(null);
    setLyrics(null);

    try {
      const response = await fetch("/api/yodafy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ song }),
      });

      const data = await response.json();

      if (data.success) {
        setLyrics(data.lyrics);
      } else {
        setError(data.error);
      }
    } catch {
      setError("A disturbance in the Force, there is. Try again later, you must.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl">
        <header className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-yoda-green sm:text-5xl">
            Yodafy
          </h1>
          <p className="text-lg text-saber-gold">
            Transform lyrics into Yoda&apos;s wisdom, you shall.
          </p>
        </header>

        <div className="mb-8">
          <SearchForm onSubmit={handleSearch} isLoading={isLoading} />
        </div>

        <div className="min-h-[200px]">
          {isLoading ? (
            <LoadingState />
          ) : (
            <LyricsDisplay
              lyrics={lyrics}
              error={error}
              onRetry={lastSong ? () => handleSearch(lastSong) : undefined}
            />
          )}
        </div>
      </div>

      <YodaImage />
    </main>
  );
}
