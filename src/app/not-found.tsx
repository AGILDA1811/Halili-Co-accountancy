import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page py-24">
      <p className="eyebrow">404</p>
      <h1 className="display text-5xl md:text-6xl">That page is not here.</h1>
      <p className="mt-6 max-w-md text-[17px] leading-relaxed font-light">
        The address may have changed. The practice is still at 37 Mill Street.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to the homepage
      </Link>
    </main>
  );
}
