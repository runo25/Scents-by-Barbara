export type FragranceCategory = 'perfumes' | 'colognes' | 'unisex' | 'discovery-sets';

export type ScentFamily =
  | 'woody'
  | 'floral'
  | 'amber-spice'
  | 'fresh-citrus'
  | 'gourmand';

export type ConcentrationType =
  | 'Extrait de Parfum'
  | 'Eau de Parfum'
  | 'Cologne Intense'
  | 'Eau de Toilette'
  | 'Cologne'
  | 'Discovery Coffret';

export interface SizeOption {
  id: string;
  label: string;
  volumeMl: string;
  price: number;
  detail: string;
}

export interface OlfactoryPyramid {
  top: string[];
  heart: string[];
  base: string[];
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface Fragrance {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: FragranceCategory;
  categoryLabel: string;
  scentFamily: ScentFamily;
  scentFamilyLabel: string;
  secondaryFamilies: ScentFamily[];
  concentration: ConcentrationType;
  oilConcentration: string;
  image: string;
  galleryImages: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  sizes: SizeOption[];
  pyramid: OlfactoryPyramid;
  sillageLevel: 1 | 2 | 3 | 4 | 5;
  sillageLabel: string;
  longevityLevel: 1 | 2 | 3 | 4 | 5;
  longevityLabel: string;
  seasons: string[];
  timeOfDay: string;
  shortDescription: string;
  editorialStory: string;
  barbaraNote: string;
  ingredientsAndProvenance: string;
  layeringSlugs: string[];
  layeringGuidance: string;
  supportsEngraving: boolean;
  reviews: CustomerReview[];
}

export interface CartItem {
  key: string;
  slug: string;
  sizeId: string;
  quantity: number;
  engravingText?: string;
  giftNote?: string;
}

export interface BagState {
  items: CartItem[];
  complimentaryVials: string[]; // up to 2 fragrance slugs
}

export interface OrderShipping {
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  stateRegion: string;
  postalCode: string;
  country: string;
}

export type DeliveryMethodId = 'standard' | 'express' | 'atelier-gift';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  estimatedDelivery: string;
  shipping: OrderShipping;
  deliveryMethod: DeliveryMethodId;
  deliveryLabel: string;
  deliveryFee: number;
  subtotal: number;
  total: number;
  cardBrand: string;
  cardLast4: string;
  items: Array<{
    slug: string;
    name: string;
    concentration: string;
    sizeLabel: string;
    unitPrice: number;
    quantity: number;
    image: string;
    engravingText?: string;
    giftNote?: string;
  }>;
  complimentaryVials: Array<{
    slug: string;
    name: string;
  }>;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  heroImage: string;
  featuredFragranceSlugs: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}
