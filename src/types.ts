export type ScentFamily = 'Woody' | 'Amber' | 'Floral' | 'Fresh' | 'Oud';

export type BottleSize = '30ml' | '50ml' | '100ml';

export type Concentration = 'Extrait de Parfum' | 'Eau de Parfum';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface OlfactoryNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface BottleStyle {
  liquidTop: string;
  liquidBottom: string;
  glassTint: string;
  capColor: string;
  capFinish: 'obsidian' | 'crimson' | 'bronze' | 'slate';
  silhouette: 'rectangular' | 'cylindrical' | 'faceted' | 'apothecary';
  labelAccent: string;
}

export interface Fragrance {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  family: ScentFamily;
  secondaryFamily?: ScentFamily;
  concentration: Concentration;
  description: string;
  story: string;
  prices: Record<BottleSize, number>;
  notes: OlfactoryNotes;
  longevity: number; // 1-10
  sillage: number; // 1-10
  longevityHours: string;
  sillageLabel: 'Intimate' | 'Moderate' | 'Expansive' | 'Unmistakable';
  occasion: string;
  image?: string;
  /** Positioning for crisp editorial overlay inside generated blank bottle label */
  labelOverlay?: {
    topPercent: string;
    leftPercent: string;
    widthPercent: string;
    heightPercent: string;
  };
  bottleStyle: BottleStyle;
  featuredRank: number;
  tag?: string;
  moods: ('bold' | 'sensual' | 'minimal' | 'nocturnal')[];
  times: ('day' | 'dusk' | 'night')[];
  notePrefs: ('smoke-wood' | 'amber-spice' | 'petal-skin' | 'green-citrus')[];
}

export interface CartItem {
  id: string; // `${fragranceId}-${size}`
  fragranceId: string;
  name: string;
  concentration: Concentration;
  family: ScentFamily;
  size: BottleSize;
  price: number;
  quantity: number;
  image?: string;
  bottleStyle: BottleStyle;
}

export interface DiscoveryKitItem {
  id: string;
  name: string;
  price: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  date: string;
  email: string;
  shippingName: string;
  shippingCity: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}
