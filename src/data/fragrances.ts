import type { Fragrance, ScentFamily } from '../types';

export interface ScentFamilyMeta {
  id: ScentFamily;
  label: string;
  tagline: string;
  description: string;
  image: string;
  signatureNotes: string[];
}

export const SCENT_FAMILIES: ScentFamilyMeta[] = [
  {
    id: 'woody',
    label: 'Woody',
    tagline: 'Architectural & Grounded',
    description:
      'Aged agarwood, Atlas cedar, creamy Mysore sandalwood, and smoked oakmoss—composed for quiet depth and enduring skin warmth.',
    image: '/images/ingredient-woody.jpg',
    signatureNotes: ['Atlas Cedarwood', 'Mysore Sandalwood', 'Aged Agarwood', 'Haitian Vetiver'],
  },
  {
    id: 'floral',
    label: 'Floral',
    tagline: 'Luminous & Velvety',
    description:
      'Hand-harvested Damask rose petals, night-blooming sambac jasmine, and airy white tea blossoms freed from powdery cliché.',
    image: '/images/ingredient-floral.jpg',
    signatureNotes: ['Damask Rose', 'Sambac Jasmine', 'White Peony', 'Neroli Blossom'],
  },
  {
    id: 'amber-spice',
    label: 'Amber & Spice',
    tagline: 'Resinous & Nocturnal',
    description:
      'Warm benzoin tears, Venezuelan tonka, crushed saffron threads, and roasted Arabica layered over burnished suede.',
    image: '/images/ingredient-amber.jpg',
    signatureNotes: ['Amber Resin', 'Saffron', 'Venezuelan Tonka', 'Black Cardamom'],
  },
  {
    id: 'fresh-citrus',
    label: 'Fresh & Citrus',
    tagline: 'Mineral & Sunlit',
    description:
      'Cold-pressed Calabrian bergamot, crisp Anjou pear, crushed fig leaf, and coastal sea spray resting on pale driftwood.',
    image: '/images/ingredient-citrus.jpg',
    signatureNotes: ['Calabrian Bergamot', 'Anjou Pear', 'Crushed Fig Leaf', 'Sea Spray'],
  },
  {
    id: 'gourmand',
    label: 'Gourmand',
    tagline: 'Tactile & Enveloping',
    description:
      'Whole-pod Madagascar vanilla, toasted almond blossom, and delicate spun praline balanced by dry woods and cashmere musk.',
    image: '/images/ingredient-amber.jpg',
    signatureNotes: ['Madagascar Vanilla', 'Almond Blossom', 'Praline', 'Tonka Bean'],
  },
];

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'sbb-01',
    slug: 'velvet-rose-and-oud',
    name: 'Velvet Rose & Oud',
    subtitle: 'Extrait de Parfum — Warm Floral & Aged Agarwood',
    category: 'perfumes',
    categoryLabel: 'Signature Perfume',
    scentFamily: 'floral',
    scentFamilyLabel: 'Warm Floral / Oud',
    secondaryFamilies: ['woody', 'amber-spice'],
    concentration: 'Extrait de Parfum',
    oilConcentration: '28% Extrait',
    image: '/images/velvet-rose-and-oud.jpg',
    galleryImages: [
      '/images/velvet-rose-and-oud.jpg',
      '/images/ingredient-floral.jpg',
      '/images/ingredient-woody.jpg',
    ],
    isBestseller: true,
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 145, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 215, detail: 'Signature crystal flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 320, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Pink Pepper', 'Saffron Threads'],
      heart: ['Damask Rose Absolute', 'Crimson Peony'],
      base: ['Aged Agarwood (Oud)', 'Dark Praline', 'Golden Amber'],
    },
    sillageLevel: 5,
    sillageLabel: 'Radiant to Enveloping',
    longevityLevel: 5,
    longevityLabel: '12+ Hours on Skin',
    seasons: ['Autumn', 'Winter', 'Evening'],
    timeOfDay: 'Dusk & Evening',
    shortDescription:
      'Opulent Damask rose steeped in smoky agarwood, spiced with Kashmiri saffron and softened by a whisper of dark praline.',
    editorialStory:
      'Conceived during a late-autumn stay in Grasse, Velvet Rose & Oud pairs the dewy tension of dawn-picked Damask rose petals with resinous heartwood aged in dark glass. Saffron and crushed pink pepper lift the opening before settling into an unforgettable ambered drydown.',
    barbaraNote:
      '“I wanted an oud that felt like unhurried candlelight against silk—never sharp, always tactile. We macerate the rose absolute with agarwood for nine full weeks before bottling.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Cold-macerated organic grape alcohol, Isparta Damask rose absolute (Turkey), sustainably cultivated Aquilaria agarwood accord, Kashmiri saffron extract, Reunion Island pink peppercorn CO2, labdanum amber resin. Free from phthalates, synthetic dyes, and parabens.',
    layeringSlugs: ['warm-vanilla-cashmere', 'spiced-tonka-noir'],
    layeringGuidance:
      'Layer over Warm Vanilla Cashmere to soften the smoky wood facets for black-tie evenings, or pair lightly with Santal & Fig Leaf for a dry architectural contrast.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-vro-1',
        author: 'Camille Laurent',
        location: 'New York, NY',
        rating: 5,
        title: 'An heirloom rose with extraordinary restraint',
        body: 'Most rose-oud compositions shout from across the room; this one draws people closer. Ten hours after a single spray on my cashmere scarf, the amber-praline drydown is still unmistakable.',
        date: '2026-10-18',
        verified: true,
      },
      {
        id: 'rev-vro-2',
        author: 'Nadia Haddad',
        location: 'Chicago, IL',
        rating: 5,
        title: 'Worth every single drop of the 100ml flacon',
        body: 'The saffron opening gives way to the richest velvety rose I have ever worn. The weighted glass bottle looks like sculpture on my dressing table.',
        date: '2026-09-29',
        verified: true,
      },
      {
        id: 'rev-vro-3',
        author: 'Elena V.',
        location: 'Boston, MA',
        rating: 5,
        title: 'My autumn signature',
        body: 'Wore this to an evening gallery opening and three strangers asked what maison it came from. Smooth, dark, and effortlessly composed.',
        date: '2026-09-04',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-02',
    slug: 'midnight-cedar-and-bergamot',
    name: 'Midnight Cedar & Bergamot',
    subtitle: 'Eau de Parfum — Woody Aromatic Cologne',
    category: 'colognes',
    categoryLabel: 'Artisan Cologne',
    scentFamily: 'woody',
    scentFamilyLabel: 'Woody Aromatic',
    secondaryFamilies: ['fresh-citrus'],
    concentration: 'Eau de Parfum',
    oilConcentration: '20% Eau de Parfum',
    image: '/images/midnight-cedar-and-bergamot.jpg',
    galleryImages: [
      '/images/midnight-cedar-and-bergamot.jpg',
      '/images/ingredient-woody.jpg',
      '/images/ingredient-citrus.jpg',
    ],
    isBestseller: true,
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 120, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 180, detail: 'Signature smoked flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 265, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Calabrian Bergamot', 'Black Cardamom'],
      heart: ['Atlas Cedarwood', 'Clary Sage'],
      base: ['Haitian Vetiver', 'Smoked Oakmoss'],
    },
    sillageLevel: 4,
    sillageLabel: 'Moderate to Strong',
    longevityLevel: 4,
    longevityLabel: '9–11 Hours on Skin',
    seasons: ['All Seasons', 'Evening'],
    timeOfDay: 'Day to Night',
    shortDescription:
      'Crisp Calabrian bergamot and green cardamom cut sharply through dry Atlas cedarwood, clary sage, and smoked Haitian vetiver.',
    editorialStory:
      'Tailored like an unlined charcoal wool coat, Midnight Cedar & Bergamot opens with bright cold-pressed citrus rind before revealing its dry forest spine. As night deepens, earthy Haitian vetiver and smoked oakmoss cling cleanly to collar and wrist.',
    barbaraNote:
      '“True elegance in a cologne lies in tension: sunlit Mediterranean bergamot meeting the cool stillness of Atlas cedar after dusk.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'First-press Calabrian bergamot oil (bergapten-free), Guatemalan black cardamom, Moroccan Atlas cedarwood oil, French clary sage, sustainably harvested Les Cayes Haitian vetiver, purified oakmoss absolute.',
    layeringSlugs: ['ambergris-and-sea-salt', 'spiced-tonka-noir'],
    layeringGuidance:
      'Wear alone for crisp daytime precision, or layer a single mist of Spiced Tonka Noir over the heart for evening warmth.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-mcb-1',
        author: 'Julian Mercer',
        location: 'San Francisco, CA',
        rating: 5,
        title: 'Tailored, dry, and never cloying',
        body: 'The bergamot and cardamom open razor-clean, and within thirty minutes it settles into the finest dry cedarwood I own. Lasts from morning briefing straight through dinner.',
        date: '2026-11-02',
        verified: true,
      },
      {
        id: 'rev-mcb-2',
        author: 'Marcus Sterling',
        location: 'Austin, TX',
        rating: 5,
        title: 'Quiet confidence in a smoked glass bottle',
        body: 'Zero synthetic shower-gel sweetness—pure wood, citrus peel, and vetiver root. The magnetic cap and heavy glass feel genuinely substantial.',
        date: '2026-10-11',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-03',
    slug: 'warm-vanilla-cashmere',
    name: 'Warm Vanilla Cashmere',
    subtitle: 'Eau de Parfum — Gourmand Amber',
    category: 'perfumes',
    categoryLabel: 'Signature Perfume',
    scentFamily: 'gourmand',
    scentFamilyLabel: 'Gourmand Amber',
    secondaryFamilies: ['amber-spice', 'woody'],
    concentration: 'Eau de Parfum',
    oilConcentration: '22% Eau de Parfum',
    image: '/images/warm-vanilla-cashmere.jpg',
    galleryImages: [
      '/images/warm-vanilla-cashmere.jpg',
      '/images/ingredient-amber.jpg',
      '/images/atelier-barbara.jpg',
    ],
    isBestseller: true,
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 125, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 185, detail: 'Frosted cashmere flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 275, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Almond Blossom', 'Sweet Mandarin'],
      heart: ['Florentine White Iris', 'Roasted Tonka Bean'],
      base: ['Madagascar Vanilla Pod', 'Creamy Sandalwood', 'Skin Musk'],
    },
    sillageLevel: 3,
    sillageLabel: 'Intimate to Moderate',
    longevityLevel: 4,
    longevityLabel: '8–10 Hours on Skin',
    seasons: ['Autumn', 'Winter', 'Early Spring'],
    timeOfDay: 'All Day & Cozy Evenings',
    shortDescription:
      'An adult, architectural vanilla—dry Florentine iris and split Madagascar pods wrapped in sandalwood and second-skin cashmere musk.',
    editorialStory:
      'Stripped of sugary confection, Warm Vanilla Cashmere celebrates the smoky, botanical complexity of cured Sava-region vanilla beans. Powdery white iris and almond blossom lend a weightless silk veil before melting into sandalwood and warm skin musk.',
    barbaraNote:
      '“Cashmere should never feel heavy. By threading Florentine iris butter through whole Madagascar vanilla, the warmth stays luminous and whisper-soft.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Cured Madagascar bourbon vanilla CO2 extract, Florentine orris root butter, roasted Venezuelan tonka bean absolute, Australian sandalwood, luminous skin-musk accord, Sicilian sweet mandarin.',
    layeringSlugs: ['velvet-rose-and-oud', 'santal-and-fig-leaf'],
    layeringGuidance:
      'Acts as the maison’s ultimate foundation scent—layer beneath Velvet Rose & Oud or Sparkling Pear Blossom to add creamy longevity.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-wvc-1',
        author: 'Sophia Bellini',
        location: 'Seattle, WA',
        rating: 5,
        title: 'Finally, a refined grown-up vanilla',
        body: 'No cupcake sweetness whatsoever. It smells like warm cashmere, iris powder, and real vanilla pods warming in sunlight. I engraved my initials on the 50ml flacon and cherish it.',
        date: '2026-11-10',
        verified: true,
      },
      {
        id: 'rev-wvc-2',
        author: 'Hannah Lindqvist',
        location: 'Minneapolis, MN',
        rating: 5,
        title: 'Intimate, comforting, and sophisticated',
        body: 'My husband immediately noticed this the first morning I wore it. Soft sillage that lingers close to the skin all day.',
        date: '2026-10-03',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-04',
    slug: 'spiced-tonka-noir',
    name: 'Spiced Tonka Noir',
    subtitle: 'Cologne Intense — Spicy Oriental',
    category: 'colognes',
    categoryLabel: 'Artisan Cologne',
    scentFamily: 'amber-spice',
    scentFamilyLabel: 'Spicy Oriental',
    secondaryFamilies: ['woody', 'gourmand'],
    concentration: 'Cologne Intense',
    oilConcentration: '24% Cologne Intense',
    image: '/images/spiced-tonka-noir.jpg',
    galleryImages: [
      '/images/spiced-tonka-noir.jpg',
      '/images/ingredient-amber.jpg',
      '/images/ingredient-woody.jpg',
    ],
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 135, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 198, detail: 'Espresso-amber flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 295, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Grated Nutmeg', 'Sicilian Blood Orange'],
      heart: ['Roasted Coffee Bean', 'High-Altitude Lavender'],
      base: ['Venezuelan Tonka', 'Burnished Leather', 'Siam Benzoin'],
    },
    sillageLevel: 4,
    sillageLabel: 'Moderate to Strong',
    longevityLevel: 5,
    longevityLabel: '10–12 Hours on Skin',
    seasons: ['Autumn', 'Winter'],
    timeOfDay: 'Evening & Late Night',
    shortDescription:
      'Dark roasted coffee and aromatic French lavender folded into spiced nutmeg, burnished leather, and resinous Venezuelan tonka.',
    editorialStory:
      'Inspired by wood-paneled Milanese espresso bars at midnight, Spiced Tonka Noir opens with bright blood orange rind and dry nutmeg before unveiling roasted Arabica and cool mountain lavender. Siam benzoin and supple leather anchor the drydown with unmistakable poise.',
    barbaraNote:
      '“Lavender is the secret architecture here—it keeps the roasted coffee and tonka crisp and aristocratic rather than heavy.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Cold-pressed Sicilian blood orange, Indonesian nutmeg oil, dark-roast Arabica coffee CO2, Haute-Provence fine lavender, Venezuelan tonka bean absolute, Laos benzoin tears, suede leather accord.',
    layeringSlugs: ['midnight-cedar-and-bergamot', 'velvet-rose-and-oud'],
    layeringGuidance:
      'Pairs magnificently with Midnight Cedar & Bergamot when transitioning tailored daywear into winter evening attire.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-stn-1',
        author: 'Arthur Pendelton',
        location: 'Washington, DC',
        rating: 5,
        title: 'Magnetic without ever trying too hard',
        body: 'The roasted coffee and blood orange opening is extraordinary. Once the leather and benzoin settle in after an hour, it becomes pure luxury.',
        date: '2026-10-27',
        verified: true,
      },
      {
        id: 'rev-stn-2',
        author: 'Devon K.',
        location: 'Denver, CO',
        rating: 5,
        title: 'My definitive cold-weather cologne',
        body: 'Lasts well into the next morning on wool coats. Warm, slightly smoky, impeccably balanced.',
        date: '2026-09-19',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-05',
    slug: 'sparkling-pear-blossom',
    name: 'Sparkling Pear Blossom',
    subtitle: 'Eau de Toilette — Fresh Fruity Floral',
    category: 'perfumes',
    categoryLabel: 'Signature Perfume',
    scentFamily: 'fresh-citrus',
    scentFamilyLabel: 'Fresh Fruity Floral',
    secondaryFamilies: ['floral'],
    concentration: 'Eau de Toilette',
    oilConcentration: '15% Eau de Toilette',
    image: '/images/sparkling-pear-blossom.jpg',
    galleryImages: [
      '/images/sparkling-pear-blossom.jpg',
      '/images/ingredient-citrus.jpg',
      '/images/ingredient-floral.jpg',
    ],
    isNew: true,
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 105, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 155, detail: 'Crystal apothecary flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 225, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Crisp Anjou Pear', 'Tunisian Neroli'],
      heart: ['Silver White Tea', 'Dewy Freesia'],
      base: ['Clean Virginia Cedar', 'Ambrette Seed'],
    },
    sillageLevel: 2,
    sillageLabel: 'Airy & Luminous',
    longevityLevel: 3,
    longevityLabel: '6–7 Hours on Skin',
    seasons: ['Spring', 'Summer'],
    timeOfDay: 'Morning & Sunlit Afternoon',
    shortDescription:
      'Sunlit Anjou pear and sparkling Tunisian neroli floating over delicate white tea, crisp freesia, and botanical ambrette seed.',
    editorialStory:
      'Bottled like early spring sunlight through a conservatory window, Sparkling Pear Blossom captures orchard freshness with poised restraint. Crisp pear skin and neroli petals dissolve into serene white tea and soft botanical musk from ambrette seed.',
    barbaraNote:
      '“I reach for Sparkling Pear Blossom on bright mornings when the air still carries dew. Ambrette seed gives it a subtle, skin-warm finish that lingers far longer than typical citrus florals.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Natural Anjou pear accord, steam-distilled Tunisian bitter-orange neroli, white tea leaf infusion, sheer freesia petals, Virginia cedarwood, Peruvian ambrette seed oil.',
    layeringSlugs: ['jasmine-and-white-tea', 'warm-vanilla-cashmere'],
    layeringGuidance:
      'Mist over Jasmine & White Tea for a radiant bridal or garden-party trail, or anchor with Warm Vanilla Cashmere in cooler weather.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-spb-1',
        author: 'Claire Bennett',
        location: 'Charleston, SC',
        rating: 5,
        title: 'Effortless spring light in a bottle',
        body: 'Crisp, juicy pear without ever smelling syrupy. The neroli and ambrette drydown feels like freshly pressed linen in the sun.',
        date: '2026-10-14',
        verified: true,
      },
      {
        id: 'rev-spb-2',
        author: 'Mei-Ling Zhou',
        location: 'Los Angeles, CA',
        rating: 5,
        title: 'My daily studio fragrance',
        body: 'So clean and uplifting. Ideal when you want a refined presence that never overwhelms a room.',
        date: '2026-08-28',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-06',
    slug: 'jasmine-and-white-tea',
    name: 'Jasmine & White Tea',
    subtitle: 'Eau de Parfum — Ethereal Floral',
    category: 'perfumes',
    categoryLabel: 'Signature Perfume',
    scentFamily: 'floral',
    scentFamilyLabel: 'Ethereal Floral',
    secondaryFamilies: ['fresh-citrus'],
    concentration: 'Eau de Parfum',
    oilConcentration: '20% Eau de Parfum',
    image: '/images/jasmine-and-white-tea.jpg',
    galleryImages: [
      '/images/jasmine-and-white-tea.jpg',
      '/images/ingredient-floral.jpg',
      '/images/atelier-barbara.jpg',
    ],
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 120, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 178, detail: 'Signature crystal flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 260, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Green Mandarin', 'Dewy Violet Leaf'],
      heart: ['Sambac Jasmine Absolute', 'Silver Needle White Tea'],
      base: ['Sheer White Musk', 'Velvet Cashmeran'],
    },
    sillageLevel: 3,
    sillageLabel: 'Graceful & Poised',
    longevityLevel: 4,
    longevityLabel: '8–9 Hours on Skin',
    seasons: ['Spring', 'Summer', 'Early Autumn'],
    timeOfDay: 'Daytime & Candlelit Dinner',
    shortDescription:
      'Luminous sambac jasmine petals steeped in Fujian silver needle white tea, brightened by green mandarin and silky cashmeran.',
    editorialStory:
      'Rather than heavy indolic jasmine, Barbara composed Jasmine & White Tea around the hushed transparency of morning petals floating in porcelain tea. Green mandarin rind lifts the opening into an alabaster musk drydown of crystalline calm.',
    barbaraNote:
      '“Quiet luxury in floral form: jasmine stripped of theatricality, steeped gently alongside silver needle tea until only pure radiance remains.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Italian green mandarin oil, Egyptian violet leaf, Indian Sambac jasmine absolute, silver needle tea accord, clean cashmeran wood, sheer white musk.',
    layeringSlugs: ['sparkling-pear-blossom', 'santal-and-fig-leaf'],
    layeringGuidance:
      'Pairs seamlessly with Santal & Fig Leaf to introduce a meditative woody green facet beneath the luminous white florals.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-jwt-1',
        author: 'Isabelle Moreau',
        location: 'Montreal, QC',
        rating: 5,
        title: 'Serene, luminous, utterly timeless',
        body: 'I usually shy away from jasmine perfumes, yet the silver needle tea balances every petal into pure tranquility. My new signature for the office and travel.',
        date: '2026-11-05',
        verified: true,
      },
      {
        id: 'rev-jwt-2',
        author: 'Rachel S.',
        location: 'Portland, OR',
        rating: 5,
        title: 'Pure porcelain elegance',
        body: 'The cashmeran drydown feels like warm sunlit skin after a quiet morning bath. Subtle, lasting, and unmistakably high-craft.',
        date: '2026-09-22',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-07',
    slug: 'santal-and-fig-leaf',
    name: 'Santal & Fig Leaf',
    subtitle: 'Extrait de Parfum — Unisex Woody Green',
    category: 'unisex',
    categoryLabel: 'Unisex Extrait',
    scentFamily: 'woody',
    scentFamilyLabel: 'Woody Green',
    secondaryFamilies: ['fresh-citrus'],
    concentration: 'Extrait de Parfum',
    oilConcentration: '26% Extrait',
    image: '/images/santal-and-fig-leaf.jpg',
    galleryImages: [
      '/images/santal-and-fig-leaf.jpg',
      '/images/ingredient-woody.jpg',
      '/images/ingredient-citrus.jpg',
    ],
    isBestseller: true,
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 140, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 205, detail: 'Signature heavy-base flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 305, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Crushed Green Fig Leaf', 'Violet Stem'],
      heart: ['Creamy Mysore Sandalwood', 'Pallida Orris'],
      base: ['Dry Papyrus', 'Sun-Warmed Dry Amber'],
    },
    sillageLevel: 4,
    sillageLabel: 'Distinctive & Architectural',
    longevityLevel: 5,
    longevityLabel: '10–12 Hours on Skin',
    seasons: ['All Seasons'],
    timeOfDay: 'Morning through Midnight',
    shortDescription:
      'Sun-crushed Mediterranean fig leaf and cool orris root draped over creamy Mysore sandalwood, dry papyrus, and pale amber.',
    editorialStory:
      'An icon of genderless minimalism, Santal & Fig Leaf evokes an afternoon beneath gnarled fig trees bordering an ancient stone courtyard. Green sap and leafy crispness gradually melt into milky sandalwood and parchment-dry papyrus.',
    barbaraNote:
      '“Every wardrobe needs a scent that belongs equally to anyone who wears it—architectural, serene, and subtly hypnotic.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Wild fig leaf absolute, violet leaf extract, ethically cultivated sandalwood album oil, aged Iris pallida butter, Egyptian papyrus oil, mineral dry amber.',
    layeringSlugs: ['ambergris-and-sea-salt', 'velvet-rose-and-oud'],
    layeringGuidance:
      'Stunning layered over Ambergris & Sea Salt for a sunlit coastal courtyard mood, or beside Velvet Rose & Oud for smoky depth.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-sfl-1',
        author: 'Soren Lindholm',
        location: 'Brooklyn, NY',
        rating: 5,
        title: 'The finest green sandalwood on the market',
        body: 'Both my partner and I share the 100ml flacon. The crushed fig leaf opening is astonishingly lifelike before yielding to smooth, creamy sandalwood.',
        date: '2026-11-12',
        verified: true,
      },
      {
        id: 'rev-sfl-2',
        author: 'Amara Okafor',
        location: 'Atlanta, GA',
        rating: 5,
        title: 'Architectural and endlessly wearable',
        body: 'Papyrus and orris give this such a gallery-like stillness. Ten hours later I can still trace the dry sandalwood on my wrist.',
        date: '2026-10-08',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-08',
    slug: 'ambergris-and-sea-salt',
    name: 'Ambergris & Sea Salt',
    subtitle: 'Cologne — Mineral Marine',
    category: 'colognes',
    categoryLabel: 'Artisan Cologne',
    scentFamily: 'fresh-citrus',
    scentFamilyLabel: 'Mineral Marine',
    secondaryFamilies: ['woody'],
    concentration: 'Cologne',
    oilConcentration: '18% Cologne',
    image: '/images/ambergris-and-sea-salt.jpg',
    galleryImages: [
      '/images/ambergris-and-sea-salt.jpg',
      '/images/ingredient-citrus.jpg',
      '/images/ingredient-woody.jpg',
    ],
    isNew: true,
    sizes: [
      { id: '30ml', label: '30ml', volumeMl: '1.0 fl oz', price: 115, detail: 'Hand-filled travel flacon' },
      { id: '50ml', label: '50ml', volumeMl: '1.7 fl oz', price: 168, detail: 'Frosted sea-mist flacon' },
      { id: '100ml', label: '100ml', volumeMl: '3.4 fl oz', price: 248, detail: 'Atelier collector flacon' },
    ],
    pyramid: {
      top: ['Atlantic Sea Spray', 'Pink Grapefruit Zest'],
      heart: ['Sun-Bleached Driftwood', 'Wild Juniper Berry'],
      base: ['Mineral Ambergris Accord', 'White Cedar'],
    },
    sillageLevel: 3,
    sillageLabel: 'Crisp & Breezy',
    longevityLevel: 4,
    longevityLabel: '7–9 Hours on Skin',
    seasons: ['Spring', 'Summer', 'Warm Autumn'],
    timeOfDay: 'Morning & Coastal Afternoon',
    shortDescription:
      'Bracing sea spray and crisp grapefruit zest over sun-bleached driftwood, crushed juniper berry, and warm mineral ambergris.',
    editorialStory:
      'Forget harsh aquatic clichés. Ambergris & Sea Salt captures the mineral stillness of salt drying on warm limestone cliffs after an Atlantic squall—brightened with juniper berry and anchored by luminous cruelty-free ambergris and pale cedar.',
    barbaraNote:
      '“Salt air has a warmth to it when it meets stone and driftwood. That quiet mineral glow is what makes this cologne feel effortless year-round.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Cold-pressed Florida pink grapefruit zest, Balkan juniper berry oil, botanical mineral ambergris accord (100% vegan), driftwood accord, bleached white cedarwood.',
    layeringSlugs: ['santal-and-fig-leaf', 'midnight-cedar-and-bergamot'],
    layeringGuidance:
      'Mist over Santal & Fig Leaf for a sunlit Mediterranean escape, or over Midnight Cedar & Bergamot for crisp daytime polish.',
    supportsEngraving: true,
    reviews: [
      {
        id: 'rev-ass-1',
        author: 'Liam Gallagher-Vance',
        location: 'Newport, RI',
        rating: 5,
        title: 'Real salt air and warm stone',
        body: 'Nothing synthetic or overly sharp—just windswept driftwood, juniper, and mineral warmth. The frosted glass flacon looks sublime in natural light.',
        date: '2026-10-21',
        verified: true,
      },
      {
        id: 'rev-ass-2',
        author: 'Tessa Morales',
        location: 'Miami, FL',
        rating: 5,
        title: 'Freshness that actually lasts in humidity',
        body: 'Colognes usually vanish within two hours in warm weather, yet the ambergris base keeps this glowing on my skin all afternoon.',
        date: '2026-09-12',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-09',
    slug: 'signature-discovery-wardrobe',
    name: 'The Signature Discovery Wardrobe',
    subtitle: '5 × 10ml Glass Atomizer Coffret',
    category: 'discovery-sets',
    categoryLabel: 'Discovery Coffret',
    scentFamily: 'floral',
    scentFamilyLabel: 'Curated Wardrobe',
    secondaryFamilies: ['woody', 'gourmand', 'fresh-citrus'],
    concentration: 'Discovery Coffret',
    oilConcentration: '5 × 10ml (50ml Total)',
    image: '/images/signature-discovery-wardrobe.jpg',
    galleryImages: [
      '/images/signature-discovery-wardrobe.jpg',
      '/images/atelier-barbara.jpg',
      '/images/hero-atelier.jpg',
    ],
    isBestseller: true,
    sizes: [
      {
        id: 'coffret-5x10',
        label: '5 × 10ml Coffret',
        volumeMl: '50ml Total',
        price: 118,
        detail: 'Belgian linen presentation box + $35 credit toward any full flacon',
      },
    ],
    pyramid: {
      top: ['Velvet Rose & Oud', 'Warm Vanilla Cashmere'],
      heart: ['Santal & Fig Leaf', 'Jasmine & White Tea'],
      base: ['Sparkling Pear Blossom', 'Hand-Numbered Olfactory Cards'],
    },
    sillageLevel: 4,
    sillageLabel: 'Full Wardrobe Range',
    longevityLevel: 4,
    longevityLabel: '6–12+ Hours Across Scents',
    seasons: ['All Seasons'],
    timeOfDay: 'Day, Travel & Evening',
    shortDescription:
      'Five 10ml heavy-glass travel atomizers housed in raw Belgian linen—featuring Barbara’s five most beloved perfumes and unisex extraits.',
    editorialStory:
      'Designed to live with each composition across changing weather and moods, The Signature Discovery Wardrobe presents Velvet Rose & Oud, Warm Vanilla Cashmere, Santal & Fig Leaf, Jasmine & White Tea, and Sparkling Pear Blossom in refillable 10ml atomizers with magnetic caps.',
    barbaraNote:
      '“A fine fragrance reveals itself over days, not thirty seconds at a counter. Wear each atomizer from morning into evening to discover which accord becomes truly yours.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Includes five 10ml glass vaporizers with brushed champagne-gold and matte-black caps, five letterpress blotter cards, and a bespoke $35 atelier privilege card redeemable toward your next 50ml or 100ml flacon.',
    layeringSlugs: ['velvet-rose-and-oud', 'santal-and-fig-leaf'],
    layeringGuidance:
      'Experiment by pairing Warm Vanilla Cashmere underneath Velvet Rose & Oud, or misting Sparkling Pear Blossom over Santal & Fig Leaf.',
    supportsEngraving: false,
    reviews: [
      {
        id: 'rev-sdw-1',
        author: 'Victoria Alcott',
        location: 'Philadelphia, PA',
        rating: 5,
        title: 'The most exquisite gift presentation',
        body: 'The linen coffret feels like an archival art book. All five atomizers are generous 10ml sizes—plenty for weeks of wear and effortless for carry-on travel.',
        date: '2026-11-15',
        verified: true,
      },
      {
        id: 'rev-sdw-2',
        author: 'Grace O’Connor',
        location: 'Nashville, TN',
        rating: 5,
        title: 'Helped me find two full-bottle favorites',
        body: 'I expected to love Warm Vanilla Cashmere most, and I did—yet Santal & Fig Leaf completely stole my heart by day three.',
        date: '2026-10-19',
        verified: true,
      },
    ],
  },
  {
    id: 'sbb-10',
    slug: 'gentlemans-cologne-quartet',
    name: 'The Gentleman’s Cologne Quartet',
    subtitle: '4 × 10ml Travel Atomizer Set',
    category: 'discovery-sets',
    categoryLabel: 'Discovery Coffret',
    scentFamily: 'woody',
    scentFamilyLabel: 'Woody, Marine & Spice',
    secondaryFamilies: ['amber-spice', 'fresh-citrus'],
    concentration: 'Discovery Coffret',
    oilConcentration: '4 × 10ml (40ml Total)',
    image: '/images/gentlemans-cologne-quartet.jpg',
    galleryImages: [
      '/images/gentlemans-cologne-quartet.jpg',
      '/images/midnight-cedar-and-bergamot.jpg',
      '/images/spiced-tonka-noir.jpg',
    ],
    sizes: [
      {
        id: 'coffret-4x10',
        label: '4 × 10ml Quartet',
        volumeMl: '40ml Total',
        price: 98,
        detail: 'Smoked-linen travel coffret + $25 credit toward any full flacon',
      },
    ],
    pyramid: {
      top: ['Midnight Cedar & Bergamot', 'Ambergris & Sea Salt'],
      heart: ['Spiced Tonka Noir', 'Santal & Fig Leaf'],
      base: ['Magnetic Travel Atomizers', 'Bespoke Layering Guide'],
    },
    sillageLevel: 4,
    sillageLabel: 'Tailored Day-to-Night Range',
    longevityLevel: 4,
    longevityLabel: '8–12 Hours Across Scents',
    seasons: ['All Seasons'],
    timeOfDay: 'Morning Briefing to Late Evening',
    shortDescription:
      'Four 10ml travel vaporizers uniting our signature colognes and woody extraits—tailored for effortless transition from coastal daylight to black-tie evening.',
    editorialStory:
      'Curated for the discerning traveler, The Gentleman’s Cologne Quartet brings together Midnight Cedar & Bergamot, Spiced Tonka Noir, Ambergris & Sea Salt, and Santal & Fig Leaf in a weighted dark-stone linen coffret with Barbara’s personal layering notes.',
    barbaraNote:
      '“Four distinct temperaments—marine stillness, crisp cedar, leafy sandalwood, and nocturnal tonka—so a gentleman is dressed for any room or climate.” — Barbara A. Amato',
    ingredientsAndProvenance:
      'Includes four 10ml glass vaporizers with magnetic metal caps, letterpress olfactory cards, and a $25 atelier privilege card redeemable on any 50ml or 100ml flacon.',
    layeringSlugs: ['midnight-cedar-and-bergamot', 'spiced-tonka-noir'],
    layeringGuidance:
      'Begin the day with Ambergris & Sea Salt and transition to dinner by layering Spiced Tonka Noir directly onto warm pulse points.',
    supportsEngraving: false,
    reviews: [
      {
        id: 'rev-gcq-1',
        author: 'Daniel Holloway',
        location: 'Dallas, TX',
        rating: 5,
        title: 'Every single vial is a standout',
        body: 'Zero weak links in the quartet. Midnight Cedar and Spiced Tonka Noir are already permanent staples in my rotation, and the box stays right in my weekender bag.',
        date: '2026-11-08',
        verified: true,
      },
      {
        id: 'rev-gcq-2',
        author: 'Oliver Grant',
        location: 'San Diego, CA',
        rating: 5,
        title: 'Elevated gifting made effortless',
        body: 'Purchased this for my father’s birthday with a handwritten gift note—the unboxing experience felt genuinely bespoke.',
        date: '2026-10-02',
        verified: true,
      },
    ],
  },
];

export const COMPLIMENTARY_VIAL_OPTIONS = FRAGRANCES.filter(
  (f) => f.category !== 'discovery-sets'
).map((f) => ({
  slug: f.slug,
  name: f.name,
  concentration: f.concentration,
  scentFamilyLabel: f.scentFamilyLabel,
  image: f.image,
}));

export function getFragranceBySlug(slug: string): Fragrance | undefined {
  return FRAGRANCES.find((f) => f.slug === slug);
}

export function getStartingPrice(fragrance: Fragrance): number {
  return Math.min(...fragrance.sizes.map((s) => s.price));
}
