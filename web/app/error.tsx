'use client';
import Link from 'next/link';

// Matches not-found.tsx. The root layout (header, footer) still renders around it.
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="wrap cs-missing">
      <p className="section-label">Error</p>
      <h1>This page didn’t load</h1>
      <p>Something went wrong on my side. Try again, or head back to the work.</p>
      <div className="hero-actions">
        <button className="button button-primary" type="button" onClick={() => retry()}>Try again</button>
        <Link className="button" href="/#work">Back to selected work</Link>
      </div>
    </section>
  );
}
