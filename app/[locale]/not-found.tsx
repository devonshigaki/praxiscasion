import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Position Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The requested resource is unavailable or has been relocated.
        </p>
        <Link 
          href="/"
          className="px-4 py-2 bg-foreground text-background rounded hover:opacity-90 inline-block"
        >
          Return to base
        </Link>
      </div>
    </div>
  );
}
