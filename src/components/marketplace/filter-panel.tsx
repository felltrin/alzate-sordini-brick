import type { ReactNode } from "react";
import {
  Check,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  TrendingDown,
  X,
} from "lucide-react";
import {
  DEAL_THRESHOLD,
  PRICE_MAX,
  PRICE_MIN,
  SKINS,
  WEAR_OPTIONS,
  formatUsd,
  type Wear,
} from "~/lib/marketplace-data";

type FilterPanelProps = {
  idPrefix: string;
  showHeading?: boolean;
  query: string;
  onQueryChange: (value: string) => void;
  minPrice: number;
  maxPrice: number;
  onPriceChange: (min: number, max: number) => void;
  selectedWears: Wear[];
  onToggleWear: (wear: Wear) => void;
  statTrakOnly: boolean;
  onStatTrakChange: (value: boolean) => void;
  dealOnly: boolean;
  onDealOnlyChange: (value: boolean) => void;
  watchlistOnly: boolean;
  onWatchlistOnlyChange: (value: boolean) => void;
  watchlistCount: number;
  activeFilterCount: number;
  onReset: () => void;
};

const PRICE_PRESETS = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100–$500", min: 100, max: 500 },
  { label: "$500–$1K", min: 500, max: 1000 },
  { label: "$1K+", min: 1000, max: PRICE_MAX },
] as const;

const STATTRAK_COUNT = SKINS.filter((item) => item.statTrak).length;
const DEAL_COUNT = SKINS.filter(
  (item) => item.dealPercent >= DEAL_THRESHOLD,
).length;

const PRICE_SPAN = PRICE_MAX - PRICE_MIN;

export function FilterPanel({
  idPrefix,
  showHeading = true,
  query,
  onQueryChange,
  minPrice,
  maxPrice,
  onPriceChange,
  selectedWears,
  onToggleWear,
  statTrakOnly,
  onStatTrakChange,
  dealOnly,
  onDealOnlyChange,
  watchlistOnly,
  onWatchlistOnlyChange,
  watchlistCount,
  activeFilterCount,
  onReset,
}: FilterPanelProps) {
  const searchId =
    idPrefix === "desktop" ? "market-search" : `market-search-${idPrefix}`;

  const minPercent = ((minPrice - PRICE_MIN) / PRICE_SPAN) * 100;
  const maxPercent = ((maxPrice - PRICE_MIN) / PRICE_SPAN) * 100;

  function updateMin(rawValue: number) {
    const next = Math.min(PRICE_MAX, Math.max(PRICE_MIN, Math.round(rawValue)));
    onPriceChange(next, Math.max(maxPrice, next));
  }

  function updateMax(rawValue: number) {
    const next = Math.min(PRICE_MAX, Math.max(PRICE_MIN, Math.round(rawValue)));
    onPriceChange(Math.min(minPrice, next), next);
  }

  function updateMinFromText(raw: string) {
    const digits = raw.replace(/[^\d]/g, "");
    updateMin(digits === "" ? 0 : Number(digits));
  }

  function updateMaxFromText(raw: string) {
    const digits = raw.replace(/[^\d]/g, "");
    updateMax(digits === "" ? PRICE_MAX : Number(digits));
  }

  return (
    <div className="text-foreground">
      {showHeading ? (
        <div className="flex items-center justify-between gap-3 px-5 pt-5">
          <div className="flex items-center gap-2.5">
            <span className="bg-primary/15 text-primary-bright grid size-9 place-items-center rounded-xl">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-semibold tracking-[-0.01em]">
                Filter listings
              </h2>
              <p className="text-muted-foreground mt-0.5 text-[11.5px]">
                Refine your search
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onReset}
            disabled={activeFilterCount === 0}
            className="focus-ring text-primary-bright hover:text-foreground disabled:text-muted-foreground/45 rounded-lg px-1.5 py-1 text-xs font-medium transition"
          >
            Reset
          </button>
        </div>
      ) : null}

      <div className={`px-5 pb-4 ${showHeading ? "pt-4" : "pt-4"}`}>
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            Search skins
          </label>
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
          />
          <input
            id={searchId}
            type="text"
            inputMode="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search items…"
            className="focus-ring border-border bg-background/60 text-foreground placeholder:text-muted-foreground focus:border-primary/50 h-11 w-full rounded-xl border pr-11 pl-10 text-[13px] transition hover:border-white/15"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onQueryChange("")}
              className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground absolute top-1/2 right-2.5 grid size-7 -translate-y-1/2 place-items-center rounded-lg transition"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 right-3 hidden h-6 min-w-6 -translate-y-1/2 place-items-center rounded-md border border-white/10 bg-white/[0.04] px-1.5 font-mono text-[10px] lg:inline-grid"
            >
              /
            </kbd>
          )}
        </div>
      </div>

      <section aria-label="Price" className="border-border border-t px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-muted-foreground text-[11px] font-semibold tracking-[0.16em] uppercase">
            Price
          </h3>
          <span className="text-muted-foreground/75 text-[11px]">USD</span>
        </div>

        <div className="relative mt-1 h-5">
          <div className="bg-secondary absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full">
            <div
              className="bg-primary-bright absolute top-0 h-full rounded-full"
              style={{
                left: `${minPercent}%`,
                width: `${Math.max(0, maxPercent - minPercent)}%`,
              }}
            />
          </div>
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={50}
            value={minPrice}
            onChange={(event) => updateMin(Number(event.target.value))}
            aria-label="Minimum price"
            aria-valuetext={formatUsd(minPrice)}
            className="range-input"
            style={{ zIndex: PRICE_MAX - minPrice < 500 ? 30 : 20 }}
          />
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={50}
            value={maxPrice}
            onChange={(event) => updateMax(Number(event.target.value))}
            aria-label="Maximum price"
            aria-valuetext={formatUsd(maxPrice)}
            className="range-input"
          />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="relative">
            <span
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs"
            >
              $
            </span>
            <input
              type="text"
              inputMode="numeric"
              aria-label="Minimum price in dollars"
              value={minPrice === PRICE_MIN ? "" : String(minPrice)}
              placeholder="0"
              onChange={(event) => updateMinFromText(event.target.value)}
              className="price-input focus-ring border-border bg-background/60 text-foreground placeholder:text-muted-foreground focus:border-primary/50 h-10 w-full rounded-xl border pr-2.5 pl-7 text-[13px] font-medium tabular-nums transition hover:border-white/15"
            />
          </div>
          <div className="relative">
            <span
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs"
            >
              $
            </span>
            <input
              type="text"
              inputMode="numeric"
              aria-label="Maximum price in dollars"
              value={maxPrice === PRICE_MAX ? "" : String(maxPrice)}
              placeholder="Any"
              onChange={(event) => updateMaxFromText(event.target.value)}
              className="price-input focus-ring border-border bg-background/60 text-foreground placeholder:text-muted-foreground focus:border-primary/50 h-10 w-full rounded-xl border pr-2.5 pl-7 text-[13px] font-medium tabular-nums transition hover:border-white/15"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const isActive = minPrice === preset.min && maxPrice === preset.max;

            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => onPriceChange(preset.min, preset.max)}
                className={`focus-ring h-7 rounded-lg border px-2.5 text-[11px] font-medium transition ${
                  isActive
                    ? "border-primary/45 bg-primary/15 text-primary-bright"
                    : "text-muted-foreground hover:text-foreground border-white/[0.06] bg-white/[0.02] hover:border-white/15"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Wear" className="border-border border-t px-5 py-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-muted-foreground text-[11px] font-semibold tracking-[0.16em] uppercase">
            Wear
          </h3>
          <span
            className="text-muted-foreground/80 max-w-[150px] truncate text-[11px]"
            title={
              selectedWears.length
                ? selectedWears.join(", ")
                : "Any wear rating"
            }
          >
            {/* {selectedWears.length ? selectedWears.join(", ") : "Any float"} */}
          </span>
        </div>

        {/* <div
          className="float-track h-2 rounded-full opacity-95"
          role="img"
          aria-label="Float scale from Factory New in green to Battle-Scarred in red"
        /> */}

        <div className="mt-3.5 grid grid-cols-5 gap-1.5">
          {WEAR_OPTIONS.map((wear) => {
            const isActive = selectedWears.includes(wear.value);

            return (
              <button
                key={wear.value}
                type="button"
                aria-pressed={isActive}
                aria-label={`${wear.value}, float ${wear.min.toFixed(2)} to ${wear.max.toFixed(2)}`}
                title={`${wear.value} · ${wear.min.toFixed(2)}–${wear.max.toFixed(2)}`}
                onClick={() => onToggleWear(wear.value)}
                className={`focus-ring h-9 rounded-xl border text-xs font-semibold transition ${
                  isActive
                    ? "border-primary/60 bg-primary/15 text-primary-bright shadow-[inset_0_0_0_1px_rgba(99,173,255,0.12)]"
                    : "text-muted-foreground hover:text-foreground border-white/[0.07] bg-white/[0.02] hover:border-white/15"
                }`}
              >
                {wear.abbr}
              </button>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Special filters"
        className="border-border border-t px-5 py-4"
      >
        <h3 className="text-muted-foreground mb-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
          Special
        </h3>

        <div className="space-y-2">
          {/* <SpecialToggle
            active={statTrakOnly}
            onClick={() => onStatTrakChange(!statTrakOnly)}
            label={<span className="text-warm font-medium">StatTrak™</span>}
            count={STATTRAK_COUNT}
          /> */}
          <SpecialToggle
            active={dealOnly}
            onClick={() => onDealOnlyChange(!dealOnly)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <TrendingDown
                  className="text-positive size-3.5"
                  aria-hidden="true"
                />
                {DEAL_THRESHOLD}%+ below market
              </span>
            }
            count={DEAL_COUNT}
          />
          <SpecialToggle
            active={watchlistOnly}
            onClick={() => onWatchlistOnlyChange(!watchlistOnly)}
            label={
              <span className="inline-flex items-center gap-1.5">
                <Star
                  className={`size-3.5 ${watchlistCount > 0 ? "text-warm" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                Watchlist only
              </span>
            }
            count={watchlistCount}
            disabled={watchlistCount === 0 && !watchlistOnly}
          />
        </div>
      </section>

      <div className="px-5 pb-5">
        <div className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3.5">
          <span className="bg-positive/10 text-positive grid size-8 shrink-0 place-items-center rounded-xl">
            <ShieldCheck className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-foreground text-xs font-medium">
              Buyer protection included
            </p>
            <p className="text-muted-foreground mt-0.5 text-[11.5px] leading-5">
              Every listing is checked before it reaches the market.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type SpecialToggleProps = {
  active: boolean;
  onClick: () => void;
  label: ReactNode;
  count: number;
  disabled?: boolean;
};

function SpecialToggle({
  active,
  onClick,
  label,
  count,
  disabled = false,
}: SpecialToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      disabled={disabled}
      className={`focus-ring flex h-11 w-full items-center justify-between gap-2 rounded-xl border px-3 text-left text-xs transition ${
        active
          ? "border-primary/40 bg-primary/[0.09] text-foreground"
          : "text-muted-foreground hover:text-foreground border-white/[0.07] bg-white/[0.02] hover:border-white/15"
      } disabled:hover:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-white/[0.07]`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className={`grid size-4 shrink-0 place-items-center rounded-[5px] border transition ${
            active
              ? "border-primary-bright bg-primary text-white"
              : "border-white/15 bg-white/[0.02]"
          }`}
        >
          {active ? <Check className="size-3" strokeWidth={3} /> : null}
        </span>
        <span className="truncate">{label}</span>
      </span>
      <span className="text-muted-foreground shrink-0 text-[11px] tabular-nums">
        {count}
      </span>
    </button>
  );
}
