interface LyricsDisplayProps {
  lyrics: string | null;
  error: string | null;
  onRetry?: () => void;
}

export function LyricsDisplay({ lyrics, error, onRetry }: LyricsDisplayProps) {
  if (error) {
    return (
      <div
        role="alert"
        className="animate-fade-in rounded-lg border border-red-500/30 bg-red-950/20 p-6 transition-all"
      >
        <p className="mb-4 text-center text-red-400">{error}</p>
        {onRetry && (
          <div className="text-center">
            <button
              onClick={onRetry}
              className="rounded-lg bg-slate-700 px-4 py-2 text-sm text-slate-200 transition-colors hover:bg-slate-600"
            >
              Try again, I shall
            </button>
          </div>
        )}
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
    <div
      role="region"
      aria-label="Yodafied lyrics"
      aria-live="polite"
      className="animate-fade-in rounded-lg border border-slate-700 bg-dark-slate p-6 transition-all"
    >
      <pre className="whitespace-pre-wrap font-sans text-slate-200 leading-relaxed">
        {lyrics}
      </pre>
    </div>
  );
}
