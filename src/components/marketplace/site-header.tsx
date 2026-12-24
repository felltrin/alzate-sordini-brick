import Image from "next/image";
import { ChevronDown, ShoppingCart } from "lucide-react";

type SiteHeaderProps = {
  cartCount: number;
  signedIn: boolean;
  onOpenCart: () => void;
  onSignIn: () => void;
  onDemoAction: (label: string) => void;
};

const NAV_ITEMS = [
  { label: "Market", href: "#marketplace", active: true },
  { label: "Database", href: null, active: false },
  { label: "Loadout", href: null, active: false },
  { label: "Tools", href: null, active: false, hasChevron: true },
] as const;

function SteamIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z" />
    </svg>
  );
}

export function SiteHeader({
  cartCount,
  signedIn,
  onOpenCart,
  onSignIn,
  onDemoAction,
}: SiteHeaderProps) {
  return (
    <header className="border-border bg-background/85 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-40 h-[68px] border-b backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1640px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#marketplace"
          aria-label="CSFloat marketplace home"
          className="focus-ring flex shrink-0 items-center gap-3 rounded-xl"
        >
          <Image
            src="/csfloat-logo.png"
            alt=""
            width={40}
            height={40}
            priority
            className="size-10 rounded-xl object-cover shadow-[0_8px_20px_-8px_rgba(0,0,0,0.95)]"
          />
          <span className="text-foreground hidden text-[19px] font-semibold tracking-[-0.03em] sm:block">
            MTGFloat
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="ml-2 hidden h-full items-center gap-0.5 md:flex lg:ml-7"
        >
          {NAV_ITEMS.map((item) => {
            const sharedClass = `relative flex h-full items-center gap-1.5 px-3.5 text-[13.5px] font-medium transition-colors ${
              item.active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`;

            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`${sharedClass} focus-ring`}
                >
                  {item.label}
                  <span className="bg-primary-bright absolute bottom-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full shadow-[0_0_14px_rgba(77,159,255,0.85)]" />
                </a>
              );
            }

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onDemoAction(item.label)}
                className={`${sharedClass} focus-ring`}
              >
                {item.label}
                {"hasChevron" in item && item.hasChevron ? (
                  <ChevronDown
                    className="size-3.5 opacity-60"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => onDemoAction("Currency switcher")}
            className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground hidden h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium transition lg:inline-flex"
          >
            USD
            <ChevronDown className="size-3.5 opacity-60" aria-hidden="true" />
          </button>
          <span
            className="bg-border mx-1 hidden h-5 w-px lg:block"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              cartCount === 0
                ? "Open cart, cart is empty"
                : `Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`
            }
            className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground relative grid size-10 place-items-center rounded-xl transition"
          >
            <ShoppingCart className="size-[18px]" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="bg-primary text-primary-foreground ring-background absolute -top-0.5 -right-0.5 grid min-w-[18px] place-items-center rounded-full px-1 text-[10px] leading-[18px] font-bold ring-2">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            ) : null}
          </button>

          {signedIn ? (
            <button
              type="button"
              onClick={onSignIn}
              aria-label="Demo profile, v0trader"
              className="focus-ring border-border bg-secondary/70 text-foreground hover:bg-secondary inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-[13px] font-semibold transition hover:border-white/15"
            >
              <span
                className="bg-positive size-1.5 rounded-full shadow-[0_0_8px_rgba(61,214,140,0.9)]"
                aria-hidden="true"
              />
              <span className="max-w-[74px] truncate">v0trader</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-[13px] font-semibold shadow-[0_10px_24px_-12px_rgba(47,139,255,0.95)] transition sm:px-4"
            >
              {/* <SteamIcon className="size-4" /> */}
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
