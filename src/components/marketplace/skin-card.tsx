import {
  ArrowDownRight,
  Check,
  ShoppingCart,
  Star,
  Sticker,
} from "lucide-react";
import {
  formatUsd,
  listingMarketPrice,
  listingTitle,
  listingWearLine,
  type SkinListing,
} from "~/lib/marketplace-data";
import { TONE_STYLES } from "~/components/marketplace/tone-styles";

type SkinCardProps = {
  item: SkinListing;
  index: number;
  isFavorite: boolean;
  inCart: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onBuyNow: (id: string) => void;
};

export function SkinCard({
  item,
  index,
  isFavorite,
  inCart,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
}: SkinCardProps) {
  const tone = TONE_STYLES[item.tone];
  const title = listingTitle(item);
  const wearLine = listingWearLine(item);
  const stickerCount = item.stickers?.length ?? 0;
  const paintSeed = Math.min(100, Math.max(0, item.float * 100));

  if (tone)
    return (
      <article
        className="card-enter group border-border bg-card relative flex flex-col overflow-hidden rounded-2xl border shadow-[0_18px_44px_-30px_rgba(0,0,0,0.95)] transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_26px_52px_-26px_rgba(0,0,0,0.98)] motion-reduce:transform-none motion-reduce:transition-none"
        style={{ animationDelay: `${Math.min(index, 11) * 40}ms` }}
      >
        <div
          className="relative flex h-[168px] shrink-0 items-center justify-center overflow-hidden"
          style={{ backgroundImage: tone.glow }}
        >
          {item.specialLabel ? (
            <span
              className="absolute top-3 left-3 z-10 inline-flex h-6 items-center rounded-md border border-white/10 bg-black/40 px-2 text-[11px] font-semibold tabular-nums backdrop-blur-md"
              style={{ color: tone.accent }}
            >
              {item.specialLabel}
            </span>
          ) : stickerCount > 0 ? (
            <span
              className="text-foreground/85 absolute top-3 left-3 z-10 inline-flex h-6 items-center gap-1 rounded-md border border-white/10 bg-black/40 px-2 text-[11px] font-semibold backdrop-blur-md"
              title={`${stickerCount} ${stickerCount === 1 ? "sticker" : "stickers"} applied`}
            >
              <Sticker
                className="text-primary-bright size-3"
                aria-hidden="true"
              />
              {stickerCount}
              <span className="sr-only"> stickers applied</span>
            </span>
          ) : null}

          <img
            src={item.image}
            alt={`${title}, ${wearLine}`}
            loading={index < 4 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className="relative z-[1] h-[152px] w-[112%] max-w-none scale-[1.12] object-contain drop-shadow-[0_18px_18px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:scale-[1.2] motion-reduce:transition-none"
          />

          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${title} from watchlist`
                : `Add ${title} to watchlist`
            }
            className="focus-ring text-foreground/65 hover:text-foreground absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-lg border border-white/10 bg-black/40 backdrop-blur-md transition hover:bg-black/60"
          >
            <Star
              aria-hidden="true"
              className={`size-4 transition ${isFavorite ? "fill-warm text-warm" : ""}`}
            />
          </button>

          <span className="text-foreground/85 absolute bottom-2.5 left-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-black/35 px-1.5 py-1 text-[10.5px] leading-none font-medium backdrop-blur-md">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                item.online
                  ? "bg-positive shadow-[0_0_8px_rgba(61,214,140,0.9)]"
                  : "bg-muted-foreground"
              }`}
            />
            {item.online ? "Online" : "Offline"}
          </span>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px]"
            style={{ backgroundColor: tone.border }}
          />
        </div>

        <div className="flex flex-1 flex-col p-3.5">
          <div className="min-h-[54px]">
            <h3 className="text-foreground line-clamp-2 text-[13.5px] leading-[1.35] font-semibold tracking-[-0.01em]">
              {item.statTrak ? (
                <span className="text-warm">StatTrak™ </span>
              ) : null}
              {item.weapon.startsWith("★") ? (
                <>
                  <Star
                    aria-hidden="true"
                    className="fill-warm text-warm mr-1 inline size-3.5 -translate-y-px"
                  />
                  {item.weapon.slice(2)}
                </>
              ) : (
                item.weapon
              )}
              <span className="text-muted-foreground/50"> | </span>
              {item.finish}
            </h3>
            <p className="text-muted-foreground mt-1 truncate text-[11.5px] leading-none">
              {wearLine}
            </p>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="text-foreground text-[19px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
              {formatUsd(item.price)}
            </span>
            <span
              className="bg-positive/10 text-positive inline-flex shrink-0 items-center gap-0.5 rounded-md px-1.5 py-1 text-[11px] leading-none font-semibold"
              title={`${item.dealPercent.toFixed(1)}% below the estimated market price of ${formatUsd(
                listingMarketPrice(item),
              )}`}
            >
              <ArrowDownRight className="size-3" aria-hidden="true" />
              {item.dealPercent.toFixed(1)}%
              <span className="sr-only"> below market</span>
            </span>
          </div>

          <div className="mt-3">
            <div className="float-track relative h-1.5 w-full rounded-full">
              <span
                aria-hidden="true"
                className="absolute top-1/2 h-3 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_2px_rgba(10,12,17,0.7),0_0_10px_rgba(255,255,255,0.55)]"
                style={{ left: `${paintSeed}%` }}
              />
            </div>
            <div className="text-muted-foreground mt-1.5 flex items-center justify-between gap-2 font-mono text-[10.5px] leading-none">
              <span className="truncate">{item.float.toFixed(12)}</span>
              <span className="text-muted-foreground/80 shrink-0">
                #{item.paintSeed}
              </span>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onBuyNow(item.id)}
              className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover h-9 flex-1 rounded-xl px-3 text-[12.5px] font-semibold shadow-[0_10px_24px_-14px_rgba(47,139,255,0.95)] transition active:scale-[0.99] motion-reduce:transform-none"
            >
              Buy now
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(item.id)}
              aria-label={
                inCart ? `${title} is in your cart` : `Add ${title} to cart`
              }
              className={`focus-ring grid size-9 shrink-0 place-items-center rounded-xl border transition ${
                inCart
                  ? "border-positive/30 bg-positive/10 text-positive"
                  : "border-border bg-secondary/60 text-muted-foreground hover:text-foreground hover:border-white/15"
              }`}
            >
              {inCart ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                <ShoppingCart className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </article>
    );
}
