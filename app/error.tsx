'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-bold mb-4">System Error</h1>
        <p className="text-muted-foreground mb-8">
          An unexpected error occurred. Please try again.
        </p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={reset}
            className="px-4 py-2 bg-foreground text-background rounded hover:opacity-90"
          >
            Try again
          </button>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-4 py-2 border border-border rounded hover:bg-secondary"
          >
            Go home
          </button>
        </div>
      </div>
    </div>
  );
}
