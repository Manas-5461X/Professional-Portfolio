import { PROFILE } from '../content/profile';

/** Minimalist espresso cup SVG with subtle rising steam lines. */
function EspressoCupIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Animated rising steam wisps */}
      <path className="bmc-steam bmc-steam-1" d="M8 6.5c0-1.2 1-1.8 1-3" />
      <path className="bmc-steam bmc-steam-2" d="M12 6.5c0-1.2 1-1.8 1-3" />
      {/* Cup body */}
      <path d="M5 9h10v6.5a4.5 4.5 0 0 1-4.5 4.5h-1A4.5 4.5 0 0 1 5 15.5V9Z" />
      {/* Animated espresso fill inside cup */}
      <path
        className="bmc-liquid"
        d="M6.4 13.2h7.2v2.1a3.1 3.1 0 0 1-3.1 3.1h-1a3.1 3.1 0 0 1-3.1-3.1v-2.1Z"
        fill="currentColor"
        stroke="none"
      />
      {/* Cup handle */}
      <path d="M15 10.5h1.8a2.2 2.2 0 0 1 0 4.4H15" />
    </svg>
  );
}

interface BuyMeACoffeeProps {
  variant: 'hero' | 'footer';
}

/**
 * Editorial "Buy me a coffee" triggers styled cleanly into the portfolio's
 * monochrome + signal-orange aesthetic with animated steam and espresso fill.
 */
export function BuyMeACoffee({ variant }: BuyMeACoffeeProps) {
  if (variant === 'hero') {
    return (
      <a
        href={PROFILE.buyMeACoffee}
        target="_blank"
        rel="noopener noreferrer"
        className="pill bmc-pill"
        aria-label="Buy Manas a coffee on BuyMeACoffee"
        title="Fuel the late-night builds"
      >
        <EspressoCupIcon className="w-[17px] h-[17px] text-[var(--signal)] bmc-icon shrink-0" />
        <span>Buy me a coffee</span>
        <span className="arrow">&#8599;</span>
      </a>
    );
  }

  return (
    <a
      href={PROFILE.buyMeACoffee}
      target="_blank"
      rel="noopener noreferrer"
      className="bmc-card group"
      data-cursor="Coffee"
      aria-label="Buy Manas a coffee on BuyMeACoffee"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="mono muted flex items-center gap-2 min-w-0">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--signal)] shadow-[0_0_8px_var(--signal)] shrink-0" />
          <span className="truncate">0xCAFEBABE // Fuel the builds</span>
        </span>
        <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--signal)] transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--signal)]/50 group-hover:bg-[var(--signal)]/15 shrink-0">
          <EspressoCupIcon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
        </span>
      </div>

      <span className="serif text-xl sm:text-2xl md:text-[1.7rem] text-[var(--paper)] leading-tight">
        Keep the late-night builds{' '}
        <span className="italic text-[var(--signal)]">caffeinated.</span>
      </span>

      <span className="mono flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--paper)] opacity-85">
        <span className="truncate">buymeacoffee.com/manas5461x</span>
        <span className="inline-flex items-center gap-1 font-medium text-[var(--signal)] shrink-0">
          <span>Pour a cup</span>
          <span className="arrow">&#8599;</span>
        </span>
      </span>
    </a>
  );
}
