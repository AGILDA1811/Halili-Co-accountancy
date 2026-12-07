"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="page py-24">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="display text-5xl md:text-6xl">Please try that again.</h1>
      <button type="button" className="btn btn-primary mt-8" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
