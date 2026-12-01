import { AlertTriangle, Inbox } from 'lucide-react';

export function LoadingState({ message = 'Loading studio experience...' }) {
  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center px-6 py-24 text-center">
      <div className="w-10 h-10 rounded-full border-2 border-[var(--color-secondary)]/30 border-t-[var(--color-secondary)] animate-spin mb-4" />
      <p className="text-xs uppercase tracking-[0.22em] opacity-60">{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Unable to load content right now.', onRetry }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center px-6 py-20 text-center max-w-lg mx-auto">
      <AlertTriangle className="w-8 h-8 text-amber-600 mb-4" />
      <h3 className="font-heading text-3xl mb-2">Content Unavailable</h3>
      <p className="text-sm opacity-70 mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="editorial-link text-xs cursor-pointer"
        >
          TRY AGAIN
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No items published yet', description = '' }) {
  return (
    <div className="py-16 px-6 text-center border border-black/10 rounded-lg bg-black/[0.02]">
      <Inbox className="w-7 h-7 mx-auto mb-3 opacity-40" />
      <p className="font-heading text-2xl mb-1">{title}</p>
      {description && <p className="text-sm opacity-65 max-w-md mx-auto">{description}</p>}
    </div>
  );
}
