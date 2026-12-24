export const CARD_TYPES = [
  "All card types",
  "Artifact",
  "Battle",
  "Creature",
  "Enchantment",
  "Instant",
  "Kindred",
  "Land",
  "Planeswalker",
  "Sorcery",
] as const;

export const CATEGORIES = [
  "All categories",
  "Rifles",
  "Knives",
  "Gloves",
  "SMGs",
  "Pistols",
  "Heavy",
  "Agents",
  "Containers",
  "Stickers",
  "Keychains",
  "Patches",
  "Collectibles",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type ListingCategory = Exclude<Category, "All categories">;

export type CardType = (typeof CARD_TYPES)[number];
export type ListingCardType = Exclude<CardType, "All card types">;

export const WEAR_NAMES = [
  "Factory New",
  "Minimal Wear",
  "Field-Tested",
  "Well-Worn",
  "Battle-Scarred",
] as const;

export const CONDITION_NAMES = [
  "Near Mint",
  "Lightly Played",
  "Moderately Played",
  "Heavily Played",
  "Damaged",
  "Unopened",
] as const;

export const RARITY = [
  "Rare",
  "Uncommon",
  "Common",
  "Mythic",
  "Special",
  "Token",
  "Land",
  "Promo",
] as const;

export type Wear = (typeof WEAR_NAMES)[number];
export type Condition = (typeof CONDITION_NAMES)[number];
export type Rarity = (typeof RARITY)[number];

export const WEAR_OPTIONS: ReadonlyArray<{
  value: Wear;
  abbr: string;
  min: number;
  max: number;
}> = [
  { value: "Factory New", abbr: "NM", min: 0, max: 0.07 },
  { value: "Minimal Wear", abbr: "LP", min: 0.07, max: 0.15 },
  { value: "Field-Tested", abbr: "MP", min: 0.15, max: 0.38 },
  { value: "Well-Worn", abbr: "HP", min: 0.38, max: 0.45 },
  { value: "Battle-Scarred", abbr: "DM", min: 0.45, max: 1 },
];
export const CONDITION_OPTIONS: ReadonlyArray<{
  value: Condition;
  abbr: string;
}> = [
  { value: "Near Mint", abbr: "NM" },
  { value: "Lightly Played", abbr: "LP" },
  { value: "Moderately Played", abbr: "MP" },
  { value: "Heavily Played", abbr: "HP" },
  { value: "Damaged", abbr: "DM" },
  { value: "Unopened", abbr: "UO" },
];

export type SkinTone = "amber" | "blue" | "mint" | "steel";

export type SkinListing = {
  id: string;
  weapon: string;
  finish: string;
  phase?: string;
  wear: Wear;
  category: ListingCategory;
  price: number;
  dealPercent: number;
  float: number;
  paintSeed: number;
  image: string;
  tone: SkinTone;
  online: boolean;
  listedMinutesAgo: number;
  statTrak?: boolean;
  specialLabel?: string;
  stickers?: string[];
  unique?: boolean;
};

export type CardListing = {
  id: string;
  name: string;
  condition: Condition;
  cardType: ListingCardType;
  price: number;
  dealPercent: number;
  image: string;
  tone: SkinTone;
  online: boolean;
  listedMinutesAgo: number;
  language: string;
  shippingCountry: string;
  set: string;
  color: string;
  rarity: Rarity;
  specialLabel?: string;
  unique?: boolean;
};

export const PRICE_MIN = 0.01;
export const PRICE_MAX = 100000;
export const DEAL_THRESHOLD = 60;

export const SKINS: SkinListing[] = [
  {
    id: "awp-dragon-lore",
    weapon: "AWP",
    finish: "Dragon Lore",
    wear: "Factory New",
    category: "Rifles",
    price: 4650,
    dealPercent: 45.5,
    float: 0.031230954453,
    paintSeed: 444,
    image: "/skins/awp-dragon-lore.avif",
    tone: "amber",
    online: true,
    listedMinutesAgo: 6,
  },
  {
    id: "butterfly-doppler-p2",
    weapon: "★ Butterfly Knife",
    finish: "Doppler",
    phase: "Phase 2",
    wear: "Factory New",
    category: "Knives",
    price: 1200,
    dealPercent: 61.4,
    float: 0.014321149327,
    paintSeed: 836,
    image: "/skins/butterfly-doppler-p2.avif",
    tone: "blue",
    online: true,
    listedMinutesAgo: 14,
  },
  {
    id: "karambit-fade",
    weapon: "★ Karambit",
    finish: "Fade",
    wear: "Factory New",
    category: "Knives",
    price: 101,
    dealPercent: 94.1,
    float: 0.05248631537,
    paintSeed: 648,
    image: "/skins/karambit-fade.avif",
    tone: "amber",
    online: true,
    listedMinutesAgo: 22,
    specialLabel: "99.9% Fade",
    unique: true,
  },
  {
    id: "sport-gloves-superconductor",
    weapon: "★ Sport Gloves",
    finish: "Superconductor",
    wear: "Field-Tested",
    category: "Gloves",
    price: 605,
    dealPercent: 70.6,
    float: 0.150797739625,
    paintSeed: 748,
    image: "/skins/sport-gloves-superconductor.avif",
    tone: "mint",
    online: false,
    listedMinutesAgo: 41,
  },
  {
    id: "butterfly-doppler-p4",
    weapon: "★ Butterfly Knife",
    finish: "Doppler",
    phase: "Phase 4",
    wear: "Factory New",
    category: "Knives",
    price: 904,
    dealPercent: 57.9,
    float: 0.026178754866,
    paintSeed: 229,
    image: "/skins/butterfly-doppler-p4.avif",
    tone: "blue",
    online: true,
    listedMinutesAgo: 55,
  },
  {
    id: "sport-gloves-vice",
    weapon: "★ Sport Gloves",
    finish: "Vice",
    wear: "Minimal Wear",
    category: "Gloves",
    price: 51.99,
    dealPercent: 95.9,
    float: 0.119276724756,
    paintSeed: 784,
    image: "/skins/sport-gloves-vice.avif",
    tone: "amber",
    online: false,
    listedMinutesAgo: 63,
  },
  {
    id: "specialist-gloves-fade",
    weapon: "★ Specialist Gloves",
    finish: "Fade",
    wear: "Factory New",
    category: "Gloves",
    price: 168.07,
    dealPercent: 86.9,
    float: 0.062357041985,
    paintSeed: 52,
    image: "/skins/specialist-gloves-fade.avif",
    tone: "amber",
    online: true,
    listedMinutesAgo: 72,
    specialLabel: "98.2% Fade",
    unique: true,
  },
  {
    id: "karambit-gamma-doppler",
    weapon: "★ Karambit",
    finish: "Gamma Doppler",
    phase: "Phase 1",
    wear: "Factory New",
    category: "Knives",
    price: 460,
    dealPercent: 69.7,
    float: 0.034149233252,
    paintSeed: 663,
    image: "/skins/karambit-gamma-doppler.avif",
    tone: "mint",
    online: true,
    listedMinutesAgo: 88,
  },
  {
    id: "ak47-vulcan",
    weapon: "AK-47",
    finish: "Vulcan",
    wear: "Factory New",
    category: "Rifles",
    price: 49,
    dealPercent: 95.3,
    float: 0.061766080558,
    paintSeed: 189,
    image: "/skins/ak47-vulcan.avif",
    tone: "blue",
    online: true,
    listedMinutesAgo: 96,
    statTrak: true,
    stickers: [
      "SK Gaming (Holo) | Atlanta 2017",
      "SK Gaming (Holo) | Atlanta 2017",
      "SK Gaming (Holo) | Atlanta 2017",
      "Headhunter (Foil)",
    ],
  },
  {
    id: "mp9-wild-lily",
    weapon: "MP9",
    finish: "Wild Lily",
    wear: "Factory New",
    category: "SMGs",
    price: 1325,
    dealPercent: 41,
    float: 0.047773271799,
    paintSeed: 322,
    image: "/skins/mp9-wild-lily.avif",
    tone: "amber",
    online: false,
    listedMinutesAgo: 104,
  },
  {
    id: "bayonet-doppler-ruby",
    weapon: "★ Bayonet",
    finish: "Doppler",
    phase: "Ruby",
    wear: "Factory New",
    category: "Knives",
    price: 705,
    dealPercent: 47.7,
    float: 0.035095021129,
    paintSeed: 215,
    image: "/skins/bayonet-doppler-ruby.avif",
    tone: "amber",
    online: true,
    listedMinutesAgo: 118,
    specialLabel: "Ruby",
    unique: true,
  },
  {
    id: "bayonet-doppler-sapphire",
    weapon: "★ Bayonet",
    finish: "Doppler",
    phase: "Sapphire",
    wear: "Factory New",
    category: "Knives",
    price: 316,
    dealPercent: 66.2,
    float: 0.007674468681,
    paintSeed: 93,
    image: "/skins/bayonet-doppler-sapphire.avif",
    tone: "blue",
    online: false,
    listedMinutesAgo: 131,
    specialLabel: "Sapphire",
    unique: true,
  },
  {
    id: "karambit-case-hardened",
    weapon: "★ Karambit",
    finish: "Case Hardened",
    wear: "Field-Tested",
    category: "Knives",
    price: 162.63,
    dealPercent: 72.6,
    float: 0.164705395699,
    paintSeed: 917,
    image: "/skins/karambit-case-hardened.avif",
    tone: "amber",
    online: true,
    listedMinutesAgo: 147,
    specialLabel: "Blue 71.7%",
    unique: true,
  },
  {
    id: "m4a1s-blue-phosphor",
    weapon: "M4A1-S",
    finish: "Blue Phosphor",
    wear: "Factory New",
    category: "Rifles",
    price: 76,
    dealPercent: 84.7,
    float: 0.024854375049,
    paintSeed: 22,
    image: "/skins/m4a1s-blue-phosphor.avif",
    tone: "blue",
    online: true,
    listedMinutesAgo: 160,
    stickers: ["Cloud9 (Holo) | Antwerp 2022", "Cloud9 (Holo) | Antwerp 2022"],
  },
  {
    id: "ak47-neon-rider",
    weapon: "AK-47",
    finish: "Neon Rider",
    wear: "Factory New",
    category: "Rifles",
    price: 16.7,
    dealPercent: 94.3,
    float: 0.055995941162,
    paintSeed: 567,
    image: "/skins/ak47-neon-rider.avif",
    tone: "amber",
    online: false,
    listedMinutesAgo: 172,
    statTrak: true,
    specialLabel: "100%",
  },
  {
    id: "deagle-hand-cannon",
    weapon: "Desert Eagle",
    finish: "Hand Cannon",
    wear: "Minimal Wear",
    category: "Pistols",
    price: 29.13,
    dealPercent: 89.9,
    float: 0.084392017421,
    paintSeed: 704,
    image: "/skins/deagle-hand-cannon.avif",
    tone: "steel",
    online: true,
    listedMinutesAgo: 190,
  },
  {
    id: "m9-bayonet-slaughter",
    weapon: "★ M9 Bayonet",
    finish: "Slaughter",
    wear: "Factory New",
    category: "Knives",
    price: 405,
    dealPercent: 39.2,
    float: 0.039895411581,
    paintSeed: 336,
    image: "/skins/m9-bayonet-slaughter.avif",
    tone: "amber",
    online: true,
    listedMinutesAgo: 210,
  },
  {
    id: "ak47-bloodsport",
    weapon: "AK-47",
    finish: "Bloodsport",
    wear: "Minimal Wear",
    category: "Rifles",
    price: 67.5,
    dealPercent: 72.9,
    float: 0.103284919125,
    paintSeed: 512,
    image: "/skins/ak47-bloodsport.avif",
    tone: "amber",
    online: false,
    listedMinutesAgo: 232,
    stickers: [
      "Astralis (Holo) | London 2018",
      "Astralis (Holo) | London 2018",
      "Astralis (Holo) | London 2018",
    ],
  },
  {
    id: "usps-printstream",
    weapon: "USP-S",
    finish: "Printstream",
    wear: "Field-Tested",
    category: "Pistols",
    price: 37.15,
    dealPercent: 84.9,
    float: 0.21890412831,
    paintSeed: 620,
    image: "/skins/usps-printstream.avif",
    tone: "mint",
    online: true,
    listedMinutesAgo: 255,
  },
  {
    id: "awp-gungnir",
    weapon: "AWP",
    finish: "Gungnir",
    wear: "Factory New",
    category: "Rifles",
    price: 7777,
    dealPercent: 52,
    float: 0.029384710394,
    paintSeed: 84,
    image: "/skins/awp-gungnir.avif",
    tone: "blue",
    online: true,
    listedMinutesAgo: 270,
    unique: true,
  },
];

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatUsd(value: number) {
  return usdFormatter.format(value);
}

export function listingTitle(item: SkinListing) {
  return `${item.statTrak ? "StatTrak™ " : ""}${item.weapon} | ${item.finish}`;
}

export function listingWearLine(item: SkinListing) {
  return item.phase ? `${item.wear} · ${item.phase}` : item.wear;
}

export function listingMarketPrice(item: SkinListing) {
  return Math.round((item.price / (1 - item.dealPercent / 100)) * 100) / 100;
}

export function findListing(id: string) {
  return SKINS.find((item) => item.id === id);
}
