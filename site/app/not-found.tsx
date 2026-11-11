import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap cs-missing">
      <p className="section-label">404</p>
      <h1>This page doesn’t exist</h1>
      <p>It may have moved or been renamed.</p>
      <Link className="button" href="/#work">Back to selected work</Link>
    </section>
  );
}
