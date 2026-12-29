"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CircleCheck, RotateCcw, SearchX, ShieldCheck, X } from "lucide-react";
import {
  DEAL_THRESHOLD,
  PRICE_MAX,
  PRICE_MIN,
  CARDS,
  findListing,
  formatUsd,
  listingTitle,
  type Wear,
  type CardType,
  type CardListing,
  type Condition,
} from "~/lib/marketplace-data";
import { SiteHeader } from "~/components/marketplace/site-header";
import { CategoryNav } from "~/components/marketplace/category-nav";
import { FilterPanel } from "~/components/marketplace/filter-panel";
import {
  MarketplaceToolbar,
  type CollectionTab,
  type SortKey,
} from "~/components/marketplace/marketplace-toolbar";
import { SidePanel } from "~/components/marketplace/side-panel";
import { CartPanel } from "~/components/marketplace/cart-panel";
import { MTGCardListing } from "./mtg-card";

type ActiveChip = {
  key: string;
  label: string;
  onRemove: () => void;
};

export function MarketplaceView() {
  const [cardType, setCardType] = useState<CardType>("All card types");
  const [query, setQuery] = useState("");
  const [minPrice, setMinPrice] = useState(PRICE_MIN);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [selectedWears, setSelectedWears] = useState<Wear[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<Condition[]>([]);
  const [statTrakOnly, setStatTrakOnly] = useState(false);
  const [dealOnly, setDealOnly] = useState(false);
  const [watchlistOnly, setWatchlistOnly] = useState(false);
  const [collectionTab, setCollectionTab] = useState<CollectionTab>("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const toastTimer = useRef<number | null>(null);
  const refreshTimer = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
    };
  }, []);

  useEffect(() => {
    function handleSlashShortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey)
        return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const input = document.getElementById(
        "market-search",
      ) as HTMLInputElement | null;
      if (input && input.offsetParent !== null) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    }

    window.addEventListener("keydown", handleSlashShortcut);
    return () => window.removeEventListener("keydown", handleSlashShortcut);
  }, []);

  const filteredListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const rows = CARDS.filter((item) => {
      if (cardType !== "All card types" && item.cardType !== cardType)
        return false;
      if (collectionTab === "unique" && !item.unique) return false;

      if (normalizedQuery) {
        const haystack = [item.set, item.name, item.condition, item.cardType]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(normalizedQuery)) return false;
      }

      if (item.price < minPrice || item.price > maxPrice) return false;
      if (dealOnly && item.dealPercent < DEAL_THRESHOLD) return false;
      if (watchlistOnly && !favorites.has(item.id)) return false;

      return true;
    });

    const sorted = [...rows];

    switch (sort) {
      case "best-deals":
        sorted.sort((a, b) => b.dealPercent - a.dealPercent);
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        sorted.sort((a, b) => a.listedMinutesAgo - b.listedMinutesAgo);
        break;
      default:
        break;
    }

    return sorted;
  }, [
    cardType,
    collectionTab,
    query,
    minPrice,
    maxPrice,
    selectedWears,
    selectedConditions,
    statTrakOnly,
    dealOnly,
    watchlistOnly,
    favorites,
    sort,
  ]);

  const cartItems = useMemo(
    () =>
      cartIds
        .map((id) => findListing(id))
        .filter((item): item is CardListing => Boolean(item)),
    [cartIds],
  );

  const activeFilterCount =
    (cardType !== "All card types" ? 1 : 0) +
    (collectionTab !== "all" ? 1 : 0) +
    (query.trim() ? 1 : 0) +
    (minPrice !== PRICE_MIN || maxPrice !== PRICE_MAX ? 1 : 0) +
    (selectedWears.length > 0 ? 1 : 0) +
    (selectedConditions.length > 0 ? 1 : 0) +
    (statTrakOnly ? 1 : 0) +
    (dealOnly ? 1 : 0) +
    (watchlistOnly ? 1 : 0);

  const activeChips: ActiveChip[] = [];

  if (cardType !== "All card types") {
    activeChips.push({
      key: "cardType",
      label: cardType,
      onRemove: () => setCardType("All card types"),
    });
  }

  if (collectionTab !== "all") {
    activeChips.push({
      key: "collection",
      label: collectionTab === "sticker" ? "Sticker combos" : "Unique items",
      onRemove: () => setCollectionTab("all"),
    });
  }

  if (query.trim()) {
    activeChips.push({
      key: "query",
      label: `Search: “${query.trim()}”`,
      onRemove: () => setQuery(""),
    });
  }

  if (minPrice !== PRICE_MIN || maxPrice !== PRICE_MAX) {
    activeChips.push({
      key: "price",
      label:
        maxPrice === PRICE_MAX
          ? `${formatUsd(minPrice)} and up`
          : `${formatUsd(minPrice)} – ${formatUsd(maxPrice)}`,
      onRemove: () => {
        setMinPrice(PRICE_MIN);
        setMaxPrice(PRICE_MAX);
      },
    });
  }

  for (const wear of selectedWears) {
    activeChips.push({
      key: `wear-${wear}`,
      label: wear,
      onRemove: () =>
        setSelectedWears((current) =>
          current.filter((value) => value !== wear),
        ),
    });
  }

  for (const condition of selectedConditions) {
    activeChips.push({
      key: `condition-${condition}`,
      label: condition,
      onRemove: () =>
        setSelectedConditions((current) =>
          current.filter((value) => value !== condition),
        ),
    });
  }

  if (statTrakOnly) {
    activeChips.push({
      key: "stattrak",
      label: "StatTrak™",
      onRemove: () => setStatTrakOnly(false),
    });
  }

  if (dealOnly) {
    activeChips.push({
      key: "deals",
      label: `${DEAL_THRESHOLD}%+ below market`,
      onRemove: () => setDealOnly(false),
    });
  }

  if (watchlistOnly) {
    activeChips.push({
      key: "watchlist",
      label: "Watchlist only",
      onRemove: () => setWatchlistOnly(false),
    });
  }

  const resetFilters = useCallback(() => {
    setCardType("All card types");
    setCollectionTab("all");
    setQuery("");
    setMinPrice(PRICE_MIN);
    setMaxPrice(PRICE_MAX);
    setSelectedWears([]);
    setSelectedConditions([]);
    setStatTrakOnly(false);
    setDealOnly(false);
    setWatchlistOnly(false);
  }, []);

  function handleToggleWear(wear: Wear) {
    setSelectedWears((current) =>
      current.includes(wear)
        ? current.filter((value) => value !== wear)
        : [...current, wear],
    );
  }

  function handleToggleCondition(condition: Condition) {
    setSelectedConditions((current) =>
      current.includes(condition)
        ? current.filter((value) => value !== condition)
        : [...current, condition],
    );
  }

  function handleToggleFavorite(id: string) {
    const item = findListing(id);
    if (!item) return;

    const wasFavorite = favorites.has(id);

    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

    notify(
      wasFavorite
        ? `${listingTitle(item)} removed from watchlist`
        : `${listingTitle(item)} added to watchlist`,
    );
  }

  function handleAddToCart(id: string) {
    const item = findListing(id);
    if (!item) return;

    if (cartIds.includes(id)) {
      notify(`${listingTitle(item)} is already in your cart`);
      return;
    }

    setCartIds((current) => [...current, id]);
    notify(`${listingTitle(item)} added to cart`);
  }

  function handleBuyNow(id: string) {
    const item = findListing(id);
    if (!item) return;

    setCartIds((current) =>
      current.includes(id) ? current : [...current, id],
    );
    setCartOpen(true);
  }

  function handleRefresh() {
    if (refreshing) return;

    setRefreshing(true);
    if (refreshTimer.current) window.clearTimeout(refreshTimer.current);

    refreshTimer.current = window.setTimeout(() => {
      setRefreshing(false);
      notify("Listings refreshed — you are up to date");
    }, 700);
  }

  function handleSignIn() {
    if (signedIn) {
      notify("Demo profile — no real account is connected");
      return;
    }

    setSignedIn(true);
    notify("Signed in as demo trader — no account was created");
  }

  function handleDemoAction(label: string) {
    notify(`${label} is not part of this demo`);
  }

  const filterPanelProps = {
    query,
    onQueryChange: setQuery,
    minPrice,
    maxPrice,
    onPriceChange: (nextMin: number, nextMax: number) => {
      setMinPrice(nextMin);
      setMaxPrice(nextMax);
    },
    selectedWears,
    selectedConditions,
    onToggleWear: handleToggleWear,
    onToggleCondition: handleToggleCondition,
    statTrakOnly,
    onStatTrakChange: setStatTrakOnly,
    dealOnly,
    onDealOnlyChange: setDealOnly,
    watchlistOnly,
    onWatchlistOnlyChange: setWatchlistOnly,
    watchlistCount: favorites.size,
    activeFilterCount,
    onReset: resetFilters,
  };

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <SiteHeader
        cartCount={cartItems.length}
        signedIn={signedIn}
        onOpenCart={() => setCartOpen(true)}
        onSignIn={handleSignIn}
        onDemoAction={handleDemoAction}
      />

      <main className="mx-auto w-full max-w-[1640px] px-4 pt-6 pb-10 sm:px-6 lg:px-8">
        <div className="flex items-start gap-6">
          <aside
            aria-label="Filter listings"
            className="bg-panel/95 sticky top-[92px] hidden max-h-[calc(100dvh-116px)] w-[292px] shrink-0 flex-col overflow-hidden rounded-[26px] border border-white/[0.08] shadow-[0_36px_90px_-28px_rgba(0,0,0,0.95),0_12px_30px_-14px_rgba(0,0,0,0.85)] ring-1 ring-black/40 backdrop-blur-2xl lg:flex"
          >
            <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <FilterPanel idPrefix="desktop" {...filterPanelProps} />
            </div>
          </aside>

          <section
            id="marketplace"
            aria-label="MTG card listings"
            className="min-w-0 flex-1 scroll-mt-24"
          >
            <CategoryNav active={cardType} onSelect={setCardType} />

            <MarketplaceToolbar
              resultCount={filteredListings.length}
              totalCount={CARDS.length}
              sort={sort}
              onSortChange={setSort}
              collectionTab={collectionTab}
              onCollectionTabChange={setCollectionTab}
              refreshing={refreshing}
              onRefresh={handleRefresh}
              activeFilterCount={activeFilterCount}
              onOpenFilters={() => setFiltersOpen(true)}
            />

            {activeChips.length > 0 ? (
              <div
                aria-label="Active filters"
                className="mb-4 flex flex-wrap items-center gap-2"
              >
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    aria-label={`Remove filter: ${chip.label}`}
                    className="focus-ring group border-primary/25 bg-primary/10 text-primary-bright hover:border-primary/45 hover:bg-primary/15 inline-flex h-8 max-w-full items-center gap-1.5 rounded-full border pr-2 pl-3 text-xs font-medium transition"
                  >
                    <span className="truncate">{chip.label}</span>
                    <X
                      className="size-3.5 shrink-0 opacity-70 transition group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="focus-ring text-muted-foreground hover:text-foreground h-8 rounded-full px-2 text-xs font-medium underline-offset-4 transition hover:underline"
                >
                  Clear all
                </button>
              </div>
            ) : null}

            {filteredListings.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                  {filteredListings.map((card, index) => (
                    <MTGCardListing
                      key={card.id}
                      card={card}
                      index={index}
                      isFavorite={favorites.has(card.id)}
                      inCart={cartIds.includes(card.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleAddToCart}
                      onBuyNow={handleBuyNow}
                    />
                  ))}
                </div>

                <div className="text-muted-foreground/70 mt-8 flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase">
                  <span className="bg-border h-px flex-1" aria-hidden="true" />
                  End of results
                  <span className="bg-border h-px flex-1" aria-hidden="true" />
                </div>
              </>
            ) : (
              <EmptyState onReset={resetFilters} />
            )}
          </section>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[1640px] px-4 pb-8 sm:px-6 lg:px-8">
        <div className="border-border text-muted-foreground flex flex-col gap-2 border-t pt-5 text-xs leading-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 CSFloat Clone — a demo interface. Not affiliated with Valve
            Corp.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck
              className="text-positive size-3.5"
              aria-hidden="true"
            />
            Mock listings · No real trades
          </p>
        </div>
      </footer>

      <SidePanel
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        labelledBy="mobile-filters-title"
        className="max-w-[390px]"
      >
        <div className="flex h-full min-h-0 flex-col">
          <header className="border-border flex items-center justify-between gap-3 border-b px-5 py-4">
            <div>
              <h2
                id="mobile-filters-title"
                className="text-foreground text-[15px] font-semibold tracking-[-0.01em]"
              >
                Filters
              </h2>
              <p className="text-muted-foreground mt-0.5 text-xs">
                Refine the marketplace
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={resetFilters}
                disabled={activeFilterCount === 0}
                className="focus-ring text-primary-bright hover:text-foreground disabled:text-muted-foreground/45 rounded-lg px-2 py-1 text-xs font-medium transition"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground grid size-9 place-items-center rounded-xl transition"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <FilterPanel
              idPrefix="mobile"
              showHeading={false}
              {...filterPanelProps}
            />
          </div>

          <footer className="border-border border-t p-4">
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover h-11 w-full rounded-xl text-sm font-semibold shadow-[0_12px_28px_-14px_rgba(47,139,255,0.95)] transition"
            >
              {`Show ${filteredListings.length} ${
                filteredListings.length === 1 ? "listing" : "listings"
              }`}
            </button>
          </footer>
        </div>
      </SidePanel>

      <CartPanel
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={(id) =>
          setCartIds((current) => current.filter((value) => value !== id))
        }
        onClear={() => setCartIds([])}
      />

      {toast ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
          <div
            role="status"
            aria-live="polite"
            className="toast-enter bg-card text-foreground flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full border border-white/10 px-4 py-2.5 text-[13px] font-medium shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)]"
          >
            <CircleCheck
              className="text-positive size-4 shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">{toast}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="bg-panel/50 flex min-h-[420px] flex-col items-center justify-center rounded-[26px] border border-dashed border-white/10 px-6 py-16 text-center">
      <span className="border-border bg-secondary text-muted-foreground grid size-14 place-items-center rounded-2xl border">
        <SearchX className="size-6" aria-hidden="true" />
      </span>
      <h2 className="text-foreground mt-4 text-lg font-semibold tracking-[-0.02em]">
        No cards in sight
      </h2>
      <p className="text-muted-foreground mt-1.5 max-w-sm text-sm leading-6">
        Nothing matches these filters right now. Try a wider price range or
        clear a filter or two.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover mt-5 inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition"
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        Reset filters
      </button>
    </div>
  );
}
