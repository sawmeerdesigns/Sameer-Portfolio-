'use client';
import '@/styles/globals.css';

// Only shows if the root layout itself fails, so it renders its own <html> and <body>.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="wrap cs-missing">
          <p className="section-label">Error</p>
          <h1>The site didn’t load</h1>
          <p>Something went wrong on my side. Try again in a moment.</p>
          <button className="button button-primary" type="button" onClick={() => retry()}>Try again</button>
        </main>
      </body>
    </html>
  );
}
