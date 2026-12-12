import Link from "next/link";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BuildingIcon,
  CheckIcon,
  ClockIcon,
  HardHatIcon,
  HomeIcon,
  PlusIcon,
  PrinterIcon,
  ShieldIcon,
  SparkIcon,
  UserIcon,
  serviceIcons,
} from "@/components/icons";
import { LogoMark } from "@/components/Logo";
import {
  audiences,
  company,
  faqs,
  highlights,
  marquee,
  printTags,
  services,
  software,
  steps,
} from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const barHeights = [
  "h-[38%]",
  "h-[52%]",
  "h-[44%]",
  "h-[63%]",
  "h-[58%]",
  "h-[72%]",
  "h-[66%]",
  "h-[80%]",
  "h-[74%]",
  "h-[88%]",
  "h-[84%]",
  "h-[96%]",
];

const barDelays = [
  "[animation-delay:300ms]",
  "[animation-delay:350ms]",
  "[animation-delay:400ms]",
  "[animation-delay:450ms]",
  "[animation-delay:500ms]",
  "[animation-delay:550ms]",
  "[animation-delay:600ms]",
  "[animation-delay:650ms]",
  "[animation-delay:700ms]",
  "[animation-delay:750ms]",
  "[animation-delay:800ms]",
  "[animation-delay:850ms]",
];

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem] lg:mx-0" aria-hidden="true">
      <div className="card-float relative z-10 p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-label uppercase">
              Your year at a glance
            </p>
            <p className="mt-1.5 font-serif text-[28px] leading-none font-medium">
              Books up to date
            </p>
          </div>
          <span className="pill pill-sage">
            <span className="dot-live" />
            Live
          </span>
        </div>

        <div className="mt-7 flex h-32 items-end gap-1.5 sm:gap-2">
          {barHeights.map((height, index) => (
            <span
              key={height}
              className={`bar flex-1 ${height} ${barDelays[index]} ${index < 9 ? "" : "bar-muted"}`}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] tracking-[0.15em] text-label">
          <span>APR</span>
          <span>JUL</span>
          <span>OCT</span>
          <span>JAN</span>
          <span>MAR</span>
        </div>

        <ul className="mt-6 flex flex-col divide-y divide-line border-t border-line">
          <li className="flex items-center justify-between gap-3 py-3.5">
            <span className="flex items-center gap-3 text-[14.5px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-peach text-clay-deep">
                <CheckIcon size={16} />
              </span>
              VAT return · Q3
            </span>
            <span className="pill pill-sage">Filed</span>
          </li>
          <li className="flex items-center justify-between gap-3 py-3.5">
            <span className="flex items-center gap-3 text-[14.5px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-peach text-clay-deep">
                <CheckIcon size={16} />
              </span>
              Payroll · RTI
            </span>
            <span className="pill pill-sage">Submitted</span>
          </li>
          <li className="flex items-center justify-between gap-3 py-3.5">
            <span className="flex items-center gap-3 text-[14.5px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-soft text-amber">
                <ClockIcon size={16} />
              </span>
              Self Assessment
            </span>
            <span className="pill pill-amber">Due 31 Jan</span>
          </li>
        </ul>
      </div>

      <div className="card-float absolute -top-6 -left-4 z-20 hidden animate-float items-center gap-3 px-4 py-3 sm:flex lg:-left-12">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-blush">
          <ShieldIcon size={18} />
        </span>
        <span>
          <span className="block text-[13px] font-medium">MTD-ready</span>
          <span className="block text-[11.5px] text-label">Digital records</span>
        </span>
      </div>

      <div className="absolute -right-3 -bottom-8 z-20 hidden animate-float-slow rounded-2xl bg-night px-5 py-4 text-paper shadow-2xl sm:block lg:-right-10">
        <p className="text-[10.5px] tracking-[0.2em] text-blush uppercase">
          Next deadline
        </p>
        <p className="mt-1 font-serif text-2xl leading-none">31 January</p>
        <p className="mt-1.5 text-[12px] text-paper/70">Reminder sent ✓</p>
      </div>

      <div className="absolute -inset-8 -z-0 rounded-[3rem] bg-gradient-to-br from-peach/70 via-transparent to-blush/30 blur-2xl" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate -mt-[84px] overflow-x-clip pt-[84px]">
      <div className="hero-bg" />
      <div className="page grid items-center gap-16 pt-14 pb-24 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pt-24 lg:pb-32">
        <div>
          <p className="intro inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 py-1.5 pr-4 pl-2 text-[13px] text-muted backdrop-blur">
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-paper">
              BEDFORD
            </span>
            Accountants in Bedford · Serving clients across the UK
          </p>
          <h1 className="display intro intro-2 mt-8 text-[48px] sm:text-[64px] lg:text-[84px] lg:leading-[1.02]">
            Clear numbers.
            <br />
            <span className="text-shine italic">Calm</span> deadlines.
          </h1>
          <p className="intro intro-3 mt-7 max-w-xl text-[18px] leading-relaxed font-light text-muted">
            Friendly, fixed-fee accountants for sole traders, landlords and small limited
            companies. We handle your bookkeeping, VAT, payroll and tax, explain it in
            plain English and file it on time with HMRC and Companies House.
          </p>
          <div className="intro intro-4 mt-10 flex flex-wrap gap-3.5">
            <Link href="/#contact" className="btn btn-primary">
              Book a free consultation
              <ArrowRightIcon size={17} />
            </Link>
            <Link href="/#services" className="btn btn-secondary">
              See our services
            </Link>
          </div>
          <ul className="intro intro-4 mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[14px] text-muted">
            {[
              "Free first consultation",
              "Fixed-fee quotes",
              "Reply within one working day",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-peach text-clay-deep">
                  <CheckIcon size={12} strokeWidth={2.4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="intro intro-3 lg:pl-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */

function MarqueeItems({ copy = false }: { copy?: boolean }) {
  return (
    <span className={copy ? "hc-marquee-copy contents" : "contents"}>
      {marquee.map((item) => (
        <span key={`${copy ? "b" : "a"}-${item}`} className="contents">
          <span>{item}</span>
          <SparkIcon size={16} className="text-clay" />
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div className="border-y border-line bg-cream py-6" aria-hidden="true">
      <div className="marquee-mask overflow-hidden">
        <div className="hc-track font-serif text-[26px] whitespace-nowrap text-stone italic">
          <MarqueeItems />
          <MarqueeItems copy />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Statement                                                           */
/* ------------------------------------------------------------------ */

export function Statement() {
  return (
    <section className="dark-glow bg-night text-paper" aria-label="How we work with you">
      <div className="page py-24 md:py-32">
        <div className="flex flex-wrap items-center gap-12 md:gap-16" data-reveal>
          <LogoMark variant="light" className="h-36 w-26 shrink-0 opacity-90" />
          <p className="max-w-4xl flex-1 font-serif text-[32px] leading-[1.18] font-normal md:text-[50px]">
            We keep your books in order so you can keep your mind on the business.{" "}
            <span className="text-gradient-light italic">
              One team, one fixed fee, no surprises.
            </span>
          </p>
        </div>
        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              data-reveal={String(index + 1)}
              className="bg-night-soft/90 p-8 md:p-10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-blush/40 text-blush">
                <CheckIcon size={18} />
              </span>
              <h3 className="mt-6 text-[19px] font-medium">{item.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed font-light text-paper/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Who we help                                                         */
/* ------------------------------------------------------------------ */

const audienceIcons = {
  user: UserIcon,
  home: HomeIcon,
  building: BuildingIcon,
  hardhat: HardHatIcon,
} as const;

export function WhoWeHelp() {
  return (
    <section id="who" className="page scroll-mt-24 pt-24 md:pt-32">
      <div className="mb-14 max-w-3xl" data-reveal>
        <p className="eyebrow">Who we help</p>
        <h2 className="display text-[44px] md:text-[64px]">
          Find the help that <span className="text-gradient italic">fits you.</span>
        </h2>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed font-light text-muted">
          Not sure what you need? Start with what describes you best and we&apos;ll take
          it from there.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((audience, index) => {
          const Icon = audienceIcons[audience.icon];
          return (
            <Link
              key={audience.title}
              href="/#contact"
              data-reveal={String(index + 1)}
              className="audience-card group flex flex-col p-7"
            >
              <span className="audience-icon">
                <Icon size={26} />
              </span>
              <h3 className="mt-6 font-serif text-[26px] leading-tight">
                {audience.title}
              </h3>
              <p className="mt-2.5 flex-1 text-[15px] leading-relaxed font-light text-muted">
                {audience.body}
              </p>
              <ul className="mt-5 flex list-none flex-wrap gap-1.5 p-0">
                {audience.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-peach px-2.5 py-1 text-[12px] text-clay-deep"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-clay-deep">
                Get a quote
                <ArrowRightIcon
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function Services() {
  return (
    <section id="services" className="page scroll-mt-24 py-24 md:py-32">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8" data-reveal>
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="display text-[44px] md:text-[68px]">
            Six services. <span className="text-gradient italic">One office.</span>
          </h2>
        </div>
        <p className="max-w-md text-[17px] leading-relaxed font-light text-muted">
          Pick a single service or hand us the lot. Every client gets a named contact and
          a clear fixed quote before work begins.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.icon];
          return (
            <article
              key={service.number}
              data-reveal={String((index % 3) + 1)}
              className="card service-card flex flex-col p-8 md:p-9"
            >
              <div className="flex items-start justify-between">
                <span className="icon-tile">
                  <Icon size={24} />
                </span>
                <span className="font-serif text-[22px] text-rule italic">
                  {service.number}
                </span>
              </div>
              <h3 className="mt-8 font-serif text-[28px] leading-tight font-medium">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-[15.5px] leading-relaxed font-light text-muted">
                {service.description}
              </p>
              <Link
                href="/#contact"
                className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-clay-deep"
              >
                <span className="link-underline">Ask about this</span>
                <ArrowUpRightIcon size={15} />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Software                                                            */
/* ------------------------------------------------------------------ */

const softwareMarks = ["X", "QB"];

export function Software() {
  return (
    <section id="software" className="scroll-mt-24 bg-sand/70">
      <div className="page py-24 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8" data-reveal>
          <div>
            <p className="eyebrow">Software we work with</p>
            <h2 className="display text-[44px] md:text-[68px]">
              Xero &amp; QuickBooks,{" "}
              <span className="text-gradient italic">done properly.</span>
            </h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed font-light text-muted">
            Already on one? We&apos;ll work in your existing file. Starting fresh?
            We&apos;ll help you choose, set it up and train you to use it.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {software.map((product, index) => (
            <article
              key={product.name}
              data-reveal={String(index + 1)}
              className="card service-card relative flex flex-col gap-6 bg-white p-8 md:p-11"
            >
              <div className="flex items-center gap-5">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-ink to-night font-serif text-2xl font-bold text-blush shadow-lg">
                  {softwareMarks[index]}
                </span>
                <h3 className="text-[40px] font-medium tracking-tight">{product.name}</h3>
              </div>
              <p className="text-[16px] leading-relaxed font-light text-muted">
                {product.body}
              </p>
              <ul className="mt-auto flex list-none flex-wrap gap-2.5 p-0">
                {product.tags.map((tag) => (
                  <li key={tag} className="chip">
                    <CheckIcon size={13} className="text-clay" strokeWidth={2.2} />
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How we work                                                         */
/* ------------------------------------------------------------------ */

export function HowWeWork() {
  return (
    <section id="how" className="page scroll-mt-24 py-24 md:py-32">
      <div className="mb-16 text-center" data-reveal>
        <p className="eyebrow">How we work</p>
        <h2 className="display text-[44px] md:text-[68px]">
          Simple from the <span className="text-gradient italic">first call.</span>
        </h2>
      </div>
      <ol className="relative grid list-none gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
        <span className="steps-line hidden lg:block" aria-hidden="true" />
        {steps.map((step, index) => (
          <li key={step.numeral} data-reveal={String(index + 1)} className="relative">
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-line bg-white font-serif text-[26px] text-clay italic shadow-[0_10px_24px_-14px_rgb(60_40_30/0.4)]">
              {step.numeral}
            </span>
            <h3 className="mt-7 text-[20px] font-medium">{step.title}</h3>
            <p className="mt-2.5 max-w-xs text-[15px] leading-relaxed font-light text-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Print & stationery                                                  */
/* ------------------------------------------------------------------ */

function PrintVisual() {
  return (
    <div
      className="relative flex min-h-[26rem] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-peach via-sand to-blush/50"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgb(255_255_255/0.7),transparent_45%)]" />
      <div className="paper-sheet absolute top-14 left-[16%] h-60 w-44 -rotate-6 p-5">
        <div className="paper-line w-3/4" />
        <div className="paper-line mt-3 w-full" />
        <div className="paper-line mt-3 w-5/6" />
        <div className="paper-line mt-3 w-2/3" />
        <div className="mt-6 h-16 rounded-lg bg-peach" />
      </div>
      <div className="paper-sheet relative z-10 h-64 w-48 rotate-3 p-6">
        <LogoMark className="h-10 w-7" />
        <p className="mt-5 font-serif text-lg leading-tight">Halili &amp; Co.</p>
        <div className="paper-line mt-4 w-full" />
        <div className="paper-line mt-3 w-4/5" />
        <div className="paper-line mt-3 w-full" />
        <div className="paper-line mt-3 w-3/5" />
      </div>
      <div className="paper-sheet absolute right-[12%] bottom-14 z-20 flex h-24 w-44 -rotate-3 flex-col justify-between bg-night p-4 text-paper">
        <span className="font-serif text-sm tracking-[0.08em]">HALILI &amp; CO.</span>
        <span className="text-[9px] tracking-[0.2em] text-blush">BUSINESS CARDS</span>
      </div>
      <div className="absolute top-6 right-6 z-20 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-2 text-[12px] font-medium shadow-lg backdrop-blur">
        <PrinterIcon size={15} className="text-clay-deep" />
        {company.street}
      </div>
    </div>
  );
}

export function PrintSection() {
  return (
    <section id="print" className="scroll-mt-24 bg-cream">
      <div className="page grid items-center gap-14 py-24 md:py-32 lg:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow">Also in store</p>
          <h2 className="display mb-6 text-[44px] md:text-[64px]">
            Printing &amp; stationery,{" "}
            <span className="text-gradient italic">downstairs.</span>
          </h2>
          <p className="mb-9 max-w-xl text-[17px] leading-relaxed font-light text-muted">
            Pop into our Mill Street shop for everyday printing, copying and scanning,
            business stationery and school supplies — while you drop off your receipts.
          </p>
          <ul className="flex list-none flex-wrap gap-2.5 p-0">
            {printTags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="2">
          <PrintVisual />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export function About() {
  return (
    <section id="about" className="dark-glow scroll-mt-24 bg-night text-paper">
      <div className="page grid items-center gap-16 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="relative mx-auto w-full max-w-md">
          <div
            role="img"
            aria-label="Marsela Halili monogram (portrait to be added)"
            className="portrait-frame relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10"
          >
            <span className="font-serif text-[140px] leading-none text-paper/90 italic">
              MH
            </span>
            <span className="absolute inset-6 rounded-[1.4rem] border border-white/10" />
          </div>
          <div className="card-float absolute -right-4 -bottom-6 flex items-center gap-3 px-5 py-4 text-ink sm:-right-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-peach text-clay-deep">
              <SparkIcon size={18} />
            </span>
            <span>
              <span className="block text-[13px] font-medium">VAT specialist</span>
              <span className="block text-[11.5px] text-label">
                Led a VAT team in London
              </span>
            </span>
          </div>
        </div>
        <div data-reveal="2">
          <p className="eyebrow eyebrow-light">Behind the practice</p>
          <h2 className="display text-[48px] md:text-[64px]">Marsela Halili</h2>
          <ul className="mt-5 mb-9 flex flex-wrap gap-2">
            {["Founder & Director", "MBA", "AATQB"].map((item) => (
              <li key={item} className="chip chip-dark">
                {item}
              </li>
            ))}
          </ul>
          <p className="mb-5 text-[17px] leading-[1.75] font-light text-paper/80">
            Marsela founded Halili &amp; Co. after years leading a VAT team in London,
            helping businesses get their indirect tax right. She holds an MBA in
            Leadership and Enterprise and a degree in Economics, and is studying towards
            ACCA.
          </p>
          <blockquote className="my-9 border-l-2 border-blush pl-6 font-serif text-[26px] leading-snug text-paper italic">
            “Give small businesses in Bedford the same care and precision larger firms
            expect — at a fee that makes sense.”
          </blockquote>
          <Link href="/#contact" className="btn btn-accent">
            Talk to Marsela
            <ArrowRightIcon size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function Faq() {
  return (
    <section id="faq" className="page scroll-mt-24 py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="eyebrow">Questions</p>
          <h2 className="display text-[44px] md:text-[60px]">
            Good to <span className="text-gradient italic">know.</span>
          </h2>
          <p className="mt-6 max-w-sm text-[17px] leading-relaxed font-light text-muted">
            Something else on your mind? Send us a note and we&apos;ll reply within one
            working day.
          </p>
          <Link href="/#contact" className="btn btn-secondary mt-8">
            Ask a question
          </Link>
        </div>
        <div className="flex flex-col gap-3" data-reveal="2">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item card group px-6 py-1 md:px-8">
              <summary className="flex items-center justify-between gap-6 py-5 text-[17.5px] font-medium">
                {faq.question}
                <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line">
                  <PlusIcon size={16} />
                </span>
              </summary>
              <p className="faq-body pb-6 text-[15.5px] leading-relaxed font-light text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
