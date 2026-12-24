import type { SkinTone } from "~/lib/marketplace-data";

export const TONE_STYLES: Record<
  SkinTone,
  { glow: string; border: string; accent: string }
> = {
  amber: {
    glow: "radial-gradient(115% 92% at 50% 112%, rgba(255, 173, 92, 0.34) 0%, rgba(255, 173, 92, 0.08) 45%, rgba(255, 173, 92, 0) 74%)",
    border: "#ffad5c",
    accent: "#ffc285",
  },
  blue: {
    glow: "radial-gradient(115% 92% at 50% 112%, rgba(77, 159, 255, 0.34) 0%, rgba(77, 159, 255, 0.08) 45%, rgba(77, 159, 255, 0) 74%)",
    border: "#4d9fff",
    accent: "#8ec6ff",
  },
  mint: {
    glow: "radial-gradient(115% 92% at 50% 112%, rgba(61, 214, 140, 0.3) 0%, rgba(61, 214, 140, 0.07) 45%, rgba(61, 214, 140, 0) 74%)",
    border: "#3dd68c",
    accent: "#86ebbc",
  },
  steel: {
    glow: "radial-gradient(115% 92% at 50% 112%, rgba(164, 178, 201, 0.24) 0%, rgba(164, 178, 201, 0.06) 45%, rgba(164, 178, 201, 0) 74%)",
    border: "#a4b2c9",
    accent: "#cbd5e4",
  },
};
