interface LyricsDisplayProps {
  lyrics: string | null;
  error: string | null;
}

export function LyricsDisplay({ lyrics, error }: LyricsDisplayProps) {
  if (error) {
    return (
      <div className="animate-fade-in rounded-lg border border-red-500/30 bg-red-950/20 p-6 transition-all">
        <p className="text-center text-red-400">{error}</p>
      </div>
    );
  }

  if (!lyrics) {
    return (
      <div className="rounded-lg border border-slate-700 bg-dark-slate/50 p-6 transition-all">
        <p className="text-center text-slate-500">
          Enter a song above, and Yodafied lyrics you shall receive, hmm.
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in rounded-lg border border-slate-700 bg-dark-slate p-6 transition-all">
      <pre className="whitespace-pre-wrap font-sans text-slate-200 leading-relaxed">
        {lyrics}
      </pre>
    </div>
  );
}
