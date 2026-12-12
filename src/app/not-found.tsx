import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <main id="main" className="relative isolate -mt-[84px] pt-[84px]">
      <div className="hero-bg" />
      <div className="page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="display text-gradient text-[140px] leading-none italic md:text-[200px]">
          404
        </p>
        <h1 className="display mt-4 text-[44px] md:text-[60px]">
          That page is not here.
        </h1>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed font-light text-muted">
          The address may have changed. The practice is still at 37 Mill Street.
        </p>
        <Link href="/" className="btn btn-primary mt-9">
          Back to the homepage
          <ArrowRightIcon size={17} />
        </Link>
      </div>
    </main>
  );
}
