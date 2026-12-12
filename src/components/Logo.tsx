type LogoMarkProps = {
  className?: string;
  variant?: "ink" | "light";
};

export function LogoMark({ className, variant = "ink" }: LogoMarkProps) {
  // Brand sheet: charcoal + rose gold on light, white + light rose when reversed.
  const ink = variant === "light" ? "#FFFFFF" : "#3C3C3C";
  const clay = variant === "light" ? "#E0BFB1" : "#A8735F";

  return (
    <svg viewBox="0 0 90 124" className={className} aria-hidden="true">
      <g fill={ink}>
        <rect x="0" y="18" width="8" height="88" />
        <rect x="81" y="18" width="8" height="88" />
        <rect x="8" y="60" width="17" height="6" />
        <rect x="64" y="60" width="17" height="6" />
      </g>
      <g fill={clay}>
        <rect x="25" y="0" width="8" height="124" />
        <rect x="56" y="0" width="8" height="124" />
        <rect x="33" y="59" width="23" height="7" />
      </g>
    </svg>
  );
}

export function Logo({ variant = "ink" }: { variant?: "ink" | "light" }) {
  return (
    <span className="flex items-center gap-3.5">
      <LogoMark className="h-11 w-8 shrink-0" variant={variant} />
      <span className="flex flex-col gap-0.5">
        <span className="font-serif text-[20px] leading-none font-medium tracking-[0.08em] sm:text-2xl">
          HALILI &amp; CO.
        </span>
        <span
          className={`text-[10px] tracking-[0.28em] sm:tracking-[0.42em] ${variant === "light" ? "text-blush" : "text-clay"}`}
        >
          ACCOUNTANCY
        </span>
      </span>
    </span>
  );
}
