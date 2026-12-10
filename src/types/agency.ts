export type Currency = "ARS" | "USD";
export type ThemeMode = "dark" | "light";

export type PalettePresetId =
  | "grafito-hueso"
  | "monocromo"
  | "obsidiana-cian"
  | "grafito-ambar"
  | "noche-violeta"
  | "arena-coral"
  | "custom";

export interface NavLinkItem {
  href: string;
  label: string;
}

export interface WebPlan {
  id: string;
  tier: string;
  name: string;
  tagline: string;
  priceARS: number;
  priceUSD: number;
  deliveryTime: string;
  idealFor: string;
  popular?: boolean;
  includedAddons?: string[];
  features: string[];
  paymentPlan: string;
}

export interface AddonModule {
  id: string;
  name: string;
  description: string;
  priceARS: number;
  priceUSD: number;
  category: "b2b" | "auth" | "automation";
}

export interface PosPlan {
  id: string;
  name: string;
  badge: string;
  priceARS: number;
  priceUSD: number;
  billingType: string;
  description: string;
  highlighted?: boolean;
  features: string[];
}

export interface AdrevOnPlan {
  code: "inicial" | "profesional" | "corporativo";
  name: string;
  tagline: string;
  baseScreens: number;
  screensLabel: string;
  priceARS: number;
  priceUSD: number;
  includedOwners: number;
  includedManagers: number;
  includedEmployees: number;
  highlighted?: boolean;
}
