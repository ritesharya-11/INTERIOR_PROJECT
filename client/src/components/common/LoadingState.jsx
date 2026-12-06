import { AlertTriangle, Inbox } from 'lucide-react';

export function LoadingState({ message = 'Loading studio experience...' }) {
  return (
    <div
      className="min-h-[55vh] flex flex-col items-center justify-center px-6 py-24 text-center"
      role="status"
      aria-live="polite"
    >
      {/* Architectural drafting-line indicator */}
      <div className="relative flex items-center justify-center w-24 mb-5">
        <span className="block h-[1px] w-full bg-[#1E1B18]/15" />
        <span className="absolute inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-[#B8924A] to-transparent animate-pulse" />
        <span className="relative z-10 w-2 h-2 rotate-45 border border-[#B8924A] bg-[#FAF8F5]" />
      </div>
      <p className="text-[11px] uppercase tracking-[0.26em] text-[#1E1B18]/60 font-medium">
        {message}
      </p>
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
