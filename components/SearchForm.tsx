"use client";

import { useState, FormEvent } from "react";

interface SearchFormProps {
  onSubmit: (song: string) => void;
  isLoading: boolean;
}

export function SearchForm({ onSubmit, isLoading }: SearchFormProps) {
  const [song, setSong] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = song.trim();
    if (trimmed) {
      onSubmit(trimmed);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full" role="search">
      <label htmlFor="song-input" className="sr-only">
        Song title
      </label>
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          id="song-input"
          type="text"
          value={song}
          onChange={(e) => setSong(e.target.value)}
          placeholder="Enter a song (e.g., 'Imagine by John Lennon')"
          className="flex-1 rounded-lg border border-slate-600 bg-dark-slate px-4 py-3 text-slate-200 placeholder-slate-500 outline-none transition-colors focus:border-yoda-green"
          disabled={isLoading}
          maxLength={200}
          aria-describedby="song-hint"
        />
        <button
          type="submit"
          disabled={isLoading || !song.trim()}
          className="rounded-lg bg-yoda-green px-8 py-3 font-semibold text-space-black transition-colors hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
          aria-busy={isLoading}
        >
          {isLoading ? "Transforming..." : "Yodafy"}
        </button>
      </div>
      <p id="song-hint" className="sr-only">
        Enter a song title and optionally the artist name
      </p>
    </form>
  );
}
