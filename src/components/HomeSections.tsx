import Link from "next/link";

import { LogoMark } from "@/components/Logo";
import { marquee, printTags, services, software, steps } from "@/lib/site";

function MarqueeItems({ copy = false }: { copy?: boolean }) {
  return (
    <span className={copy ? "hc-marquee-copy contents" : "contents"}>
      {marquee.map((item) => (
        <span key={`${copy ? "b" : "a"}-${item}`} className="contents">
          <span>{item}</span>
          <span className="text-clay" aria-hidden="true">
            ◆
          </span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="page pt-16 pb-16 md:pt-28 md:pb-24">
      <p className="eyebrow">Accountants in Bedford · Serving clients across the UK</p>
      <h1 className="display max-w-5xl text-[48px] sm:text-6xl lg:text-[96px] lg:leading-[1.02]">
        Clear numbers.
        <br />
        <span className="text-clay italic">Calm</span> deadlines.
      </h1>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-10">
        <p className="max-w-xl text-[19px] leading-relaxed font-light">
          Bookkeeping, VAT, payroll and tax for sole traders, landlords and small limited
          companies — handled properly, explained plainly, and filed on time with HMRC and
          Companies House.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Link href="/#contact" className="btn btn-primary">
            Book a free consultation
          </Link>
          <Link href="/#services" className="btn btn-secondary">
            See our services →
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="hc-track font-serif text-[26px] whitespace-nowrap text-stone">
        <MarqueeItems />
        <MarqueeItems copy />
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <section className="bg-ink text-paper" aria-label="How we work with you">
      <div className="page flex flex-wrap items-center gap-12 py-20 md:gap-16 md:py-28">
        <LogoMark variant="light" className="h-40 w-28 shrink-0" />
        <p className="max-w-3xl flex-1 font-serif text-[30px] leading-snug font-normal md:text-[46px]">
          We keep your books in order so you can keep your mind on the business.{" "}
          <span className="text-blush italic">One team, one fixed fee, no surprises.</span>
        </p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="page scroll-mt-24 py-20 md:py-28">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="display text-4xl md:text-6xl">Six services. One office.</h2>
        </div>
        <p className="max-w-md text-[17px] leading-relaxed font-light text-muted">
          Pick a single service or hand us the lot. Every client gets a named contact and a clear
          fixed quote before work begins.
        </p>
      </div>
      <div className="border-t border-ink">
        {services.map((service) => (
          <article
            key={service.number}
            className="service-row flex flex-wrap items-baseline gap-x-10 gap-y-4 px-3 py-8"
          >
            <span className="w-14 text-sm tracking-[0.1em] text-clay-deep">{service.number}</span>
            <h3 className="min-w-[16rem] flex-1 font-serif text-[28px] font-medium md:text-[34px]">
              {service.title}
            </h3>
            <p className="min-w-[18rem] flex-[2_1_26rem] text-base leading-relaxed font-light">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Software() {
  return (
    <section id="software" className="page scroll-mt-24 pb-20 md:pb-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Software we work with</p>
          <h2 className="display text-4xl md:text-6xl">
            Xero &amp; QuickBooks, <span className="text-clay italic">done properly.</span>
          </h2>
        </div>
        <p className="max-w-md text-[17px] leading-relaxed font-light text-muted">
          Already on one? We&apos;ll work in your existing file. Starting fresh? We&apos;ll help
          you choose, set it up and train you to use it.
        </p>
      </div>
      <div className="flex flex-wrap gap-6">
        {software.map((product) => (
          <article
            key={product.name}
            className="flex min-w-[min(100%,28rem)] flex-1 flex-col gap-5 rounded-sm border border-line bg-white px-8 py-10 md:px-10 md:py-11"
          >
            <h3 className="text-[40px] font-medium tracking-tight">{product.name}</h3>
            <p className="text-base leading-relaxed font-light">{product.body}</p>
            <ul className="mt-2 flex list-none flex-wrap gap-2.5 p-0">
              {product.tags.map((tag) => (
                <li key={tag} className="chip text-[13px]">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HowWeWork() {
  return (
    <section id="how" className="scroll-mt-24 bg-sand">
      <div className="page py-20 md:py-28">
        <p className="eyebrow">How we work</p>
        <h2 className="display mb-14 text-4xl md:text-6xl">Simple from the first call.</h2>
        <ol className="flex list-none flex-wrap gap-6 p-0">
          {steps.map((step) => (
            <li key={step.numeral} className="min-w-[15rem] flex-1 rounded-sm bg-paper px-7 py-9">
              <p className="mb-10 font-serif text-5xl leading-none text-clay">{step.numeral}</p>
              <h3 className="mb-3 text-[19px] font-medium">{step.title}</h3>
              <p className="text-[15px] leading-relaxed font-light">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function PrintSection() {
  return (
    <section id="print" className="page flex scroll-mt-24 flex-wrap items-center gap-14 py-20 md:py-28">
      <div className="min-w-[min(100%,26rem)] flex-1">
        <p className="eyebrow">Also in store</p>
        <h2 className="display mb-6 text-4xl md:text-6xl">
          Printing &amp; stationery, <span className="text-clay italic">downstairs.</span>
        </h2>
        <p className="mb-8 max-w-xl text-[17px] leading-relaxed font-light">
          Pop into our Mill Street shop for everyday printing, copying and scanning, business
          stationery and school supplies — while you drop off your receipts.
        </p>
        <ul className="flex list-none flex-wrap gap-2.5 p-0">
          {printTags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div
        role="img"
        aria-label="Photograph of the shop front at 37 Mill Street, still to be added"
        className="flex min-h-80 min-w-[min(100%,26rem)] flex-1 items-center justify-center rounded-sm bg-photo px-8 text-center text-sm tracking-[0.18em] text-stone"
      >
        Photograph of the shop front, 37 Mill Street — to be added
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-ink text-paper">
      <div className="page flex flex-wrap items-center gap-14 py-20 md:py-28">
        <div
          role="img"
          aria-label="Portrait of Marsela Halili, still to be added"
          className="flex min-h-[28rem] min-w-[min(100%,22rem)] flex-1 items-center justify-center rounded-sm bg-portrait px-8 text-center text-sm tracking-[0.18em] text-[#C9C1B6]"
        >
          Portrait of Marsela Halili — to be added
        </div>
        <div className="min-w-[min(100%,24rem)] flex-1">
          <p className="mb-4 text-[13px] tracking-[0.3em] text-blush uppercase">Behind the practice</p>
          <h2 className="display text-4xl md:text-[56px]">Marsela Halili</h2>
          <p className="mt-2 mb-8 text-[15px] tracking-[0.12em] text-chip">
            FOUNDER &amp; DIRECTOR · MBA · AATQB
          </p>
          <p className="mb-5 text-[17px] leading-7 font-light">
            Marsela founded Halili &amp; Co. after years leading a VAT team in London, helping
            businesses get their indirect tax right. She holds an MBA in Leadership and Enterprise
            and a degree in Economics, and is studying towards ACCA.
          </p>
          <p className="mb-10 text-[17px] leading-7 font-light">
            Her aim for the practice is simple: give small businesses in Bedford the same care and
            precision larger firms expect — at a fee that makes sense.
          </p>
          <Link
            href="/#contact"
            className="inline-block border-b border-blush pb-1.5 text-base text-paper"
          >
            Talk to Marsela →
          </Link>
        </div>
      </div>
    </section>
  );
}
