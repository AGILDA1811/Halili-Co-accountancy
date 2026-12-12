"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="relative isolate -mt-[84px] pt-[84px]">
      <div className="hero-bg" />
      <div className="page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display text-[44px] md:text-[60px]">Please try that again.</h1>
        <button type="button" className="btn btn-primary mt-9" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
