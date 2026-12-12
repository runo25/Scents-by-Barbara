import type { JournalArticle } from '../types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'architecture-of-sillage-extrait-edp-cologne',
    title: 'The Architecture of Sillage: Understanding Extrait, Eau de Parfum, and Cologne',
    category: 'Perfumery Craft',
    readTime: '5 min read',
    publishedDate: 'November 14, 2026',
    author: 'Barbara A. Amato',
    excerpt:
      'Why oil concentration shapes not only longevity, but the very tempo at which a composition unfolds on warm skin.',
    heroImage: '/images/atelier-barbara.jpg',
    featuredFragranceSlugs: ['velvet-rose-and-oud', 'midnight-cedar-and-bergamot', 'ambergris-and-sea-salt'],
    sections: [
      {
        heading: 'Beyond Percentage: The Tempo of Evaporation',
        paragraphs: [
          'When clients visit our atelier, one of the first questions they ask is whether a higher percentage of perfume oil automatically means a louder fragrance. Surprisingly, the opposite is often true. An Extrait de Parfum—typically composed between 25% and 30% aromatic oil—moves with a slower, denser cadence than an Eau de Toilette or classic Cologne.',
          'Because higher concentrations contain less volatile alcohol to flash-lift the top notes into the air, an Extrait clings intimately to skin warmth, revealing its heart and resinous base over ten to twelve unhurried hours. It creates a personal aura—noticed when someone leans in to embrace you or passes in the quiet wake of your movement.',
        ],
      },
      {
        heading: 'Choosing the Right Structure for Your Day',
        paragraphs: [
          'Eau de Parfum (18%–22%) strikes a poised equilibrium between luminous lift and enduring depth. Compositions like Midnight Cedar & Bergamot and Warm Vanilla Cashmere thrive at this concentration: the opening citrus and blossom notes project crisply across the first hour while cedarwood, vetiver, and Madagascar vanilla anchor the afternoon.',
          'Modern Artisan Colognes and Eaux de Toilette, meanwhile, celebrate immediacy and air. Rather than weighing down bright coastal salt, neroli, or crisp pear skin, a lighter carrier lets every sparkling botanical facet breathe cleanly in sunlight.',
        ],
      },
      {
        heading: 'The Role of Cold Maceration',
        paragraphs: [
          'Concentration is only half the story. At Scents by Barbara, every small batch rests in temperature-controlled dark vessels for six to nine weeks after blending. During maceration, sharp edges marry into silk: saffron softens into rose petal, and oakmoss rounds out the brightness of Calabrian bergamot. Patience, more than any raw material, is what gives fine perfumery its stillness.',
        ],
      },
    ],
  },
  {
    slug: 'art-of-fragrance-layering',
    title: 'The Art of Fragrance Layering: Composing Your Personal Signature',
    category: 'Wearing Rituals',
    readTime: '4 min read',
    publishedDate: 'October 28, 2026',
    author: 'Barbara A. Amato',
    excerpt:
      'How to pair woody, mineral, and ambered accords with architectural restraint so two compositions converse without competing.',
    heroImage: '/images/ingredient-woody.jpg',
    featuredFragranceSlugs: ['warm-vanilla-cashmere', 'santal-and-fig-leaf', 'spiced-tonka-noir'],
    sections: [
      {
        heading: 'Think Like a Tailor: Foundation First, Accent Second',
        paragraphs: [
          'Successful fragrance layering follows the same intuition as dressing in natural fabrics. Begin with your heaviest, warmest composition closest to the skin—such as Warm Vanilla Cashmere, Santal & Fig Leaf, or Spiced Tonka Noir—applied to clean, lightly moisturized pulse points.',
          'Allow two full minutes for the carrier alcohol to settle before introducing your brighter accent fragrance. Spraying an airy floral or citrus-marine scent like Sparkling Pear Blossom or Ambergris & Sea Salt second preserves its luminous top notes while letting the deeper base lend unexpected longevity.',
        ],
      },
      {
        heading: 'Three Atelier Pairings to Try This Season',
        paragraphs: [
          'For Velvet Evening Depth: Anchor wrists with one spray of Warm Vanilla Cashmere and mist Velvet Rose & Oud across the collarbone. The iris-vanilla base rounds the smoked agarwood into pure candlelight.',
          'For Sunlit Architectural Calm: Pair Ambergris & Sea Salt with Santal & Fig Leaf. Mineral driftwood and crushed green fig leaf fuse into an unmistakable Mediterranean courtyard breeze.',
          'For Tailored Dusk Transition: Wear Midnight Cedar & Bergamot throughout the workday, then add a single spray of Spiced Tonka Noir to the nape of the neck before dinner—bridging crisp bergamot into roasted coffee and suede.',
        ],
      },
      {
        heading: 'Never Rub the Wrists Together',
        paragraphs: [
          'Friction generates heat that fractures delicate top-note molecules like bergamot, pear, and neroli within seconds. Instead, press pulse points gently—or let the mist dry naturally in the air—to honor the full three-act pyramid as composed.',
        ],
      },
    ],
  },
  {
    slug: 'preserving-fine-flacons-storage-ritual',
    title: 'Preserving Fine Flacons: Light, Temperature, and the Ritual of Storage',
    category: 'Atelier Care',
    readTime: '4 min read',
    publishedDate: 'October 9, 2026',
    author: 'Barbara A. Amato',
    excerpt:
      'Natural absolutes and cold-pressed citrus oils are living botanical extracts. A quiet guide to keeping every bottle luminous for years.',
    heroImage: '/images/ingredient-amber.jpg',
    featuredFragranceSlugs: ['jasmine-and-white-tea', 'sparkling-pear-blossom', 'signature-discovery-wardrobe'],
    sections: [
      {
        heading: 'Why Sunlight and Steam Are Perfume’s Quiet Adversaries',
        paragraphs: [
          'While a row of heavy crystal flacons looks breathtaking beside a sunlit vanity window or inside a warm bathroom, ultraviolet rays and repeated humidity shifts accelerate oxidation—especially in natural citrus oils such as Calabrian bergamot and green mandarin.',
          'To preserve every delicate top note, store your bottles in a cool, dry dressing drawer, shaded wooden shelf, or inside their original rigid Belgian linen coffret away from direct noon sun and radiator warmth.',
        ],
      },
      {
        heading: 'Respecting Natural Patina in Resinous Extraits',
        paragraphs: [
          'Because Scents by Barbara refuses artificial UV stabilizers and synthetic colorants, extraits rich in Madagascar vanilla pods, amber resin, and Damask rose absolute naturally deepen slightly in hue over the months. Far from a flaw, this gentle ambering signals authentic botanical maceration—often making the base notes even smoother and rounder with age.',
        ],
      },
      {
        heading: 'Traveling with Fine Fragrance',
        paragraphs: [
          'When flying or packing for coastal weekends, leave your 100ml collector flacon safely anchored at home and slip a 10ml atomizer from The Signature Discovery Wardrobe or Gentleman’s Cologne Quartet into your carry-on. Tightly seated magnetic caps minimize air exchange and keep every accord crisp from departure to arrival.',
        ],
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
