// Pages are prerendered, so this only shows while fresh content streams in. No spinner: motion stays still.
export default function Loading() {
  return (
    <section className="wrap cs-missing" aria-busy="true">
      <p className="section-label" role="status">Loading</p>
    </section>
  );
}
