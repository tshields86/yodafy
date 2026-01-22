export function LoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-4 rounded-lg border border-slate-700 bg-dark-slate p-8"
    >
      <div
        className="h-8 w-8 animate-spin rounded-full border-4 border-slate-600 border-t-yoda-green"
        aria-hidden="true"
      />
      <p className="text-saber-gold animate-pulse">
        Transforming lyrics, I am...
      </p>
    </div>
  );
}
