import {
  ArrowUpDown,
  ChevronDown,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react'

export type SortKey =
  | 'featured'
  | 'best-deals'
  | 'price-asc'
  | 'price-desc'
  | 'float-asc'
  | 'newest'

export type CollectionTab = 'all' | 'sticker' | 'unique'

type MarketplaceToolbarProps = {
  resultCount: number
  totalCount: number
  sort: SortKey
  onSortChange: (sort: SortKey) => void
  collectionTab: CollectionTab
  onCollectionTabChange: (tab: CollectionTab) => void
  refreshing: boolean
  onRefresh: () => void
  activeFilterCount: number
  onOpenFilters: () => void
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'best-deals', label: 'Best deals' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'float-asc', label: 'Float: low to high' },
  { value: 'newest', label: 'Newest listed' },
]

const COLLECTION_TABS: { value: CollectionTab; label: string }[] = [
  { value: 'all', label: 'All items' },
  { value: 'sticker', label: 'Sticker combos' },
  { value: 'unique', label: 'Unique items' },
]

export function MarketplaceToolbar({
  resultCount,
  totalCount,
  sort,
  onSortChange,
  collectionTab,
  onCollectionTabChange,
  refreshing,
  onRefresh,
  activeFilterCount,
  onOpenFilters,
}: MarketplaceToolbarProps) {
  return (
    <div className="mt-5 mb-4 flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em] text-foreground">
            Marketplace
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-positive/20 bg-positive/10 px-2 py-0.5 text-[11px] font-medium text-positive">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-positive opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-positive" />
            </span>
            Live
          </span>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Showing <span className="font-medium text-foreground">{resultCount}</span> of{' '}
          {totalCount} listings
          <span className="text-white/20" aria-hidden="true">
            {' / '}
          </span>
          Prices in USD
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onOpenFilters}
          className="focus-ring inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-[13px] font-medium text-foreground transition hover:border-white/15 lg:hidden"
        >
          <SlidersHorizontal className="size-4 text-primary-bright" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 ? (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        <div
          role="group"
          aria-label="Listing collection"
          className="hidden h-10 items-center rounded-xl border border-border bg-panel p-1 sm:flex"
        >
          {COLLECTION_TABS.map((tab) => {
            const isActive = collectionTab === tab.value

            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCollectionTabChange(tab.value)}
                className={`focus-ring h-8 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-secondary text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="relative">
          <label htmlFor="listing-sort" className="sr-only">
            Sort listings
          </label>
          <ArrowUpDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <select
            id="listing-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortKey)}
            className="focus-ring h-10 appearance-none rounded-xl border border-border bg-card pr-8 pl-9 text-[13px] font-medium text-foreground transition hover:border-white/15"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
        </div>

        <button
          type="button"
          onClick={onRefresh}
          aria-label="Refresh listings"
          className="focus-ring grid size-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition hover:border-white/15 hover:text-foreground"
        >
          <RefreshCw
            aria-hidden="true"
            className={`size-4 ${refreshing ? 'animate-spin motion-reduce:animate-none' : ''}`}
          />
        </button>
      </div>
    </div>
  )
}
