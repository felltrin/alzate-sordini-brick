"use client";

import { useEffect, useState } from "react";
import {
  CircleCheck,
  LockKeyhole,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import {
  formatUsd,
  listingTitle,
  listingWearLine,
  type CardListing,
  type SkinListing,
} from "~/lib/marketplace-data";
import { TONE_STYLES } from "~/components/marketplace/tone-styles";
import { SidePanel } from "~/components/marketplace/side-panel";

type CartPanelProps = {
  open: boolean;
  onClose: () => void;
  items: CardListing[];
  onRemove: (id: string) => void;
  onClear: () => void;
};

type Stage = "cart" | "success";

type OrderSummary = {
  id: string;
  total: number;
  count: number;
};

const EMPTY_ORDER: OrderSummary = { id: "", total: 0, count: 0 };

export function CartPanel({
  open,
  onClose,
  items,
  onRemove,
  onClear,
}: CartPanelProps) {
  const [stage, setStage] = useState<Stage>("cart");
  const [order, setOrder] = useState<OrderSummary>(EMPTY_ORDER);

  useEffect(() => {
    if (open) return;

    const timer = window.setTimeout(() => {
      setStage("cart");
      setOrder(EMPTY_ORDER);
    }, 320);

    return () => window.clearTimeout(timer);
  }, [open]);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  function handleCheckout() {
    if (items.length === 0) return;

    setOrder({
      id: `CSF-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      total: subtotal,
      count: items.length,
    });
    setStage("success");
    onClear();
  }

  const isSuccess = stage === "success";

  return (
    <SidePanel open={open} onClose={onClose} labelledBy="cart-panel-title">
      <div className="flex h-full min-h-0 flex-col">
        <header className="border-border flex items-center justify-between gap-3 border-b px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                isSuccess
                  ? "bg-positive/10 text-positive"
                  : "bg-primary/15 text-primary-bright"
              }`}
            >
              {isSuccess ? (
                <CircleCheck className="size-5" aria-hidden="true" />
              ) : (
                <ShoppingBag className="size-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <h2
                id="cart-panel-title"
                className="text-foreground truncate text-[15px] font-semibold tracking-[-0.01em]"
              >
                {isSuccess ? "Order confirmed" : "Your cart"}
              </h2>
              <p className="text-muted-foreground mt-0.5 truncate text-xs">
                {isSuccess
                  ? `Demo order ${order.id}`
                  : `${items.length} ${items.length === 1 ? "listing" : "listings"} in your cart`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground grid size-9 shrink-0 place-items-center rounded-xl transition"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        {isSuccess ? (
          <div className="thin-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-7">
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="border-positive/25 bg-positive/10 text-positive relative grid size-20 place-items-center rounded-full border">
                <span
                  aria-hidden="true"
                  className="border-positive/20 absolute inset-2 rounded-full border"
                />
                <CircleCheck className="size-9" aria-hidden="true" />
              </div>
              <h3 className="text-foreground mt-5 text-xl font-semibold tracking-[-0.03em]">
                {"You're all set for a mock trade"}
              </h3>
              <p className="text-muted-foreground mt-2 max-w-[290px] text-sm leading-6">
                In a live marketplace, the seller would now send a Steam trade
                offer. No payment was taken in this demo.
              </p>

              <dl className="border-border bg-card mt-6 w-full rounded-2xl border p-4 text-left text-[13px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Order ID</dt>
                  <dd className="text-foreground font-mono text-xs">
                    {order.id}
                  </dd>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Items</dt>
                  <dd className="text-foreground font-medium tabular-nums">
                    {order.count}
                  </dd>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="text-foreground inline-flex items-center gap-1.5 font-medium">
                    <span
                      aria-hidden="true"
                      className="bg-warm size-1.5 rounded-full"
                    />
                    Awaiting trade
                  </dd>
                </div>
                <div className="bg-border my-3.5 h-px" />
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-foreground font-semibold">Demo total</dt>
                  <dd className="text-foreground text-lg font-semibold tracking-[-0.03em] tabular-nums">
                    {formatUsd(order.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onClose}
                className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover mt-5 h-11 w-full rounded-xl text-sm font-semibold shadow-[0_10px_24px_-14px_rgba(47,139,255,0.95)] transition"
              >
                Keep browsing
              </button>
              <p className="text-muted-foreground mt-3 text-[11px]">
                Demo checkout — no payment was taken.
              </p>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-8 pb-8 text-center">
            <span className="border-border bg-card text-muted-foreground grid size-16 place-items-center rounded-2xl border">
              <ShoppingBag className="size-7" aria-hidden="true" />
            </span>
            <h3 className="text-foreground mt-4 text-base font-semibold tracking-[-0.02em]">
              Your cart is empty
            </h3>
            <p className="text-muted-foreground mt-1.5 max-w-[240px] text-sm leading-6">
              Skins you add will show up here, ready for a mock checkout.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover mt-5 inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold transition"
            >
              Browse listings
            </button>
          </div>
        ) : (
          <>
            <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <ul aria-label="Cart items" className="space-y-3">
                {items.map((item) => {
                  const title = listingTitle(item);
                  const tone = TONE_STYLES[item.tone];

                  if (tone)
                    return (
                      <li
                        key={item.id}
                        className="border-border bg-card relative flex gap-3 rounded-2xl border p-2.5"
                      >
                        <div
                          className="bg-background/40 relative grid h-[68px] w-[92px] shrink-0 place-items-center overflow-hidden rounded-xl border border-white/[0.05]"
                          style={{ backgroundImage: tone.glow }}
                        >
                          <img
                            src={item.image}
                            alt=""
                            className="h-[64px] w-[112%] max-w-none scale-[1.1] object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1 py-0.5 pr-6">
                          <p className="text-foreground line-clamp-2 text-[12.5px] leading-[1.35] font-semibold tracking-[-0.01em]">
                            {/* {item.statTrak ? (
                              <span className="text-warm">StatTrak™ </span>
                            ) : null} */}
                            {/* {item.weapon.startsWith("★") ? (
                              <>
                                <Star
                                  aria-hidden="true"
                                  className="fill-warm text-warm mr-1 inline size-3.5 -translate-y-px"
                                />
                                {item.weapon.slice(2)}
                              </>
                            ) : ( */}
                            {item.name}
                            <span className="text-muted-foreground/50">
                              {" "}
                              |{" "}
                            </span>
                            {item.set}
                          </p>
                          <p className="text-muted-foreground mt-1 truncate text-[11px]">
                            {listingWearLine(item)}
                          </p>
                          <p className="text-foreground mt-1.5 text-sm font-semibold tracking-[-0.02em] tabular-nums">
                            {formatUsd(item.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${title} from cart`}
                          className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground absolute top-2 right-2 grid size-7 place-items-center rounded-lg transition"
                        >
                          <X className="size-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    );
                })}
              </ul>

              <div className="text-muted-foreground mt-4 flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.025] px-3 py-2.5 text-[11.5px] leading-5">
                <ShieldCheck
                  className="text-positive mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                Trade protected — the seller sends directly on Steam once
                payment clears.
              </div>
            </div>

            <footer className="border-border border-t px-5 pt-4 pb-5">
              <dl className="space-y-2 text-[13px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="text-foreground font-medium tabular-nums">
                    {formatUsd(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Buyer protection</dt>
                  <dd className="text-positive font-medium">Included</dd>
                </div>
                <div className="bg-border my-2.5 h-px" />
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-foreground font-semibold">Total</dt>
                  <dd className="text-foreground text-xl font-semibold tracking-[-0.03em] tabular-nums">
                    {formatUsd(subtotal)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleCheckout}
                className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold shadow-[0_12px_28px_-14px_rgba(47,139,255,0.95)] transition active:scale-[0.995] motion-reduce:transform-none"
              >
                <LockKeyhole className="size-4" aria-hidden="true" />
                Continue to checkout
              </button>
              <p className="text-muted-foreground mt-2.5 text-center text-[11px]">
                Demo checkout · No payment is taken
              </p>
            </footer>
          </>
        )}
      </div>
    </SidePanel>
  );
}
