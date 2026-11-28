export type Language = 'en' | 'am';

export interface Product {
  id: string;
  slug: string;
  priceEtb: number;
  weight: {
    en: string;
    am: string;
  };
  image: string;
  origin: {
    en: string;
    am: string;
  };
  elevation: string;
  harvestSeason: {
    en: string;
    am: string;
  };
  name: {
    en: string;
    am: string;
  };
  shortTag: {
    en: string;
    am: string;
  };
  tastingNotes: {
    en: string[];
    am: string[];
  };
  description: {
    en: string;
    am: string;
  };
  pairing: {
    en: string;
    am: string;
  };
  floralIntensity: number; // 1-5
  viscosity: number; // 1-5
  nectarPreset: {
    colorHex: string;
    emissiveHex: string;
    attenuationHex: string;
    roughness: number;
    swatchHex: string;
    shortLabel: {
      en: string;
      am: string;
    };
  };
}

export const HERO_ASSETS = {
  en: '/assets/aistudio/tazma_1_4d36894c.jpg',
  am: '/assets/aistudio/____2_b2bf017f.jpg',
  heritage: '/src/assets/images/heritage_highland_apiary_1795861624428.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'tigray-white',
    slug: 'tazma-white-tigray-blossom',
    priceEtb: 1850,
    weight: {
      en: '500g',
      am: '500 ግ',
    },
    image: '/src/assets/images/product_white_tigray_1795861625381.jpg',
    origin: {
      en: 'Atsbi & Adigrat Highlands, Tigray',
      am: 'አፅቢ እና ዓዲግራት ደጋማ አካባቢዎች፣ ትግራይ',
    },
    elevation: '2,780m',
    harvestSeason: {
      en: 'October — Post-Meskel Bloom',
      am: 'ጥቅምት — ከመስቀል አበባ በኋላ',
    },
    name: {
      en: 'Tazma White Tigray Blossom Honey',
      am: 'የትግራይ ነጭ አበባ ጣዝማ ማር',
    },
    shortTag: {
      en: 'Rare Ivory Cream',
      am: 'ብርቅዬ ነጭ ክሬም',
    },
    tastingNotes: {
      en: ['Wild Tebeb Sage', 'Pear Blossom', 'Velvet Finish'],
      am: ['የዱር ጠበብ', 'የአበባ መዓዛ', 'ለስላሳ ጣዕም'],
    },
    description: {
      en: 'Naturally crystallized into a silk-smooth ivory cream from high-altitude Becium grandiflorum (Tebeb) blossoms. Unheated, unfiltered, and celebrated across Ethiopia as the crown jewel of highland honeys.',
      am: 'ከፍተኛ ተራራማ ቦታዎች ላይ ከሚበቅለው የጠበብ አበባ በተፈጥሮ የረጋ ለስላሳ ነጭ ማር። ሙቀት ያልነካውና ያልተጣራ፣ የኢትዮጵያ የማር ዘውድ ተብሎ የሚታወቅ።',
    },
    pairing: {
      en: 'Spoon over warm sourdough Himbasha, swirl into spiced black tea, or savor raw at dawn.',
      am: 'በሞቀ ሕምባሻ ላይ፣ በተቀመመ ሻይ ውስጥ ወይም በማለዳ በንጹህ መልኩ ለመቅመስ ተስማሚ።',
    },
    floralIntensity: 5,
    viscosity: 5,
    nectarPreset: {
      colorHex: '#F3E7C9',
      emissiveHex: '#9A7C3A',
      attenuationHex: '#E8D5A8',
      roughness: 0.28,
      swatchHex: '#EFE2C0',
      shortLabel: {
        en: 'Tigray White',
        am: 'የትግራይ ነጭ',
      },
    },
  },
  {
    id: 'raw-honeycomb',
    slug: 'raw-highland-honeycomb-cut',
    priceEtb: 2400,
    weight: {
      en: '400g',
      am: '400 ግ',
    },
    image: '/src/assets/images/product_raw_honeycomb_1795861627132.jpg',
    origin: {
      en: 'Gojjam & Simien Ridge Apiaries',
      am: 'ጎጃም እና ሰሜን ተራራ ቀፎዎች',
    },
    elevation: '2,850m',
    harvestSeason: {
      en: 'November — First Golden Cut',
      am: 'ኅዳር — የመጀመሪያ ወርቃማ ቆረጣ',
    },
    name: {
      en: 'Raw Highland Honeycomb Cut',
      am: 'ያልተጣራ የደጋ ሰምና ማር',
    },
    shortTag: {
      en: 'Whole Capped Comb',
      am: 'ሙሉ የሰም እንጀራ',
    },
    tastingNotes: {
      en: ['Warm Beeswax', 'Meskel Daisy', 'Crisp Nectar'],
      am: ['ንጹህ ሰም', 'የአደይ አበባ', 'ጥርት ያለ ማር'],
    },
    description: {
      en: 'Hand-sliced directly from sealed beeswax frames suspended in traditional highland hives. Every translucent hexagonal cell bursts with living enzymes, wildflower pollen, and luminous golden nectar.',
      am: 'ከባህላዊ የደጋ ቀፎዎች በእጅ ተቆርጦ የቀረበ ሙሉ ሰምና ማር። እያንዳንዱ ባለ ስድስት ጎን የሰም ክፍል ህያው ንጥረ ነገሮችንና ወርቃማ ማርን ይዟል።',
    },
    pairing: {
      en: 'Serve alongside aged Ayib cottage cheese, roasted barley Kolo, or fine cheese boards.',
      am: 'ከአይብ፣ ከተቆላ ቆሎ ወይም ከልዩ የምግብ ገበታዎች ጋር ቢቀርብ ድንቅ ጣዕም ይሰጣል።',
    },
    floralIntensity: 4,
    viscosity: 4,
    nectarPreset: {
      colorHex: '#E59A18',
      emissiveHex: '#9E5804',
      attenuationHex: '#F3B438',
      roughness: 0.1,
      swatchHex: '#E59A18',
      shortLabel: {
        en: 'Raw Comb Gold',
        am: 'ወርቃማ ሰምና ማር',
      },
    },
  },
  {
    id: 'harenna-dark',
    slug: 'harenna-forest-dark-wildflower',
    priceEtb: 2100,
    weight: {
      en: '500g',
      am: '500 ግ',
    },
    image: '/src/assets/images/product_harenna_dark_1795861632021.jpg',
    origin: {
      en: 'Harenna Cloud Forest, Bale Mountains',
      am: 'ሀረና ደን፣ ባሌ ተራሮች',
    },
    elevation: '2,420m',
    harvestSeason: {
      en: 'May — Wild Forest Canopy',
      am: 'ግንቦት — የደን አበባ ወቅት',
    },
    name: {
      en: 'Harenna Forest Dark Wildflower Honey',
      am: 'የሀረና ደን ጥቁር የዱር አበባ ማር',
    },
    shortTag: {
      en: 'Deep Canopy Amber',
      am: 'ጥልቅ የደን አምበር',
    },
    tastingNotes: {
      en: ['Wild Coffee Blossom', 'Smoked Fig', 'Cacao Nib'],
      am: ['የዱር ቡና አበባ', 'የበለስ ፍሬ', 'ጥልቅ ጣዕም'],
    },
    description: {
      en: 'Foraged beneath the ancient mist-draped canopy of Ethiopia’s largest cloud forest, where wild Coffea arabica and Schefflera abyssinica bloom. Rich mahogany-amber with complex molasses depth.',
      am: 'የዱር ቡናና ጥንታዊ ዛፎች በሚበቅሉበት የሀረና ደመናማ ደን ውስጥ የተሰበሰበ። ጥልቅ ቡናማ-ወርቃማ ቀለምና የበለጸገ የተፈጥሮ ጣዕም አለው።',
    },
    pairing: {
      en: 'Drizzle beside an Ethiopian Buna ceremony, glaze roasted root vegetables, or pair with dark chocolate.',
      am: 'ከኢትዮጵያ የቡና ሥነ-ሥርዓት ጎን፣ ከተጠበሱ ምግቦች ወይም ከጥቁር ቸኮሌት ጋር ይስማማል።',
    },
    floralIntensity: 5,
    viscosity: 3,
    nectarPreset: {
      colorHex: '#6F2C08',
      emissiveHex: '#4E1902',
      attenuationHex: '#9C420E',
      roughness: 0.08,
      swatchHex: '#7A320C',
      shortLabel: {
        en: 'Harenna Dark',
        am: 'የሀረና ጥቁር',
      },
    },
  },
  {
    id: 'berele-reserve',
    slug: 'royal-berele-reserve-dipper-set',
    priceEtb: 3600,
    weight: {
      en: '750ml + Olive Dipper',
      am: '750 ሚሊ + የወይራ መቅጃ',
    },
    image: '/src/assets/images/product_berele_reserve_1795861628148.jpg',
    origin: {
      en: 'Single-Estate Highland Reserve',
      am: 'ልዩ የደጋ መንደር ምርጫ',
    },
    elevation: '2,850m',
    harvestSeason: {
      en: 'Limited Micro-Lot · Numbered',
      am: 'ውስን ምርት · ቁጥር የተሰጠው',
    },
    name: {
      en: 'Royal Berele Reserve & Wooden Dipper Set',
      am: 'የንጉሣዊ ብርሌ ማር እና የወይራ እንጨት መቅጃ ስብስብ',
    },
    shortTag: {
      en: 'Collector Gift Edition',
      am: 'የስጦታ ልዩ እትም',
    },
    tastingNotes: {
      en: ['Golden Gesho Honey', 'Warm Cardamom', 'Silky Citrus'],
      am: ['ወርቃማ ንጹህ ማር', 'የኮረሪማ ቃና', 'ለስላሳ ሎሚ'],
    },
    description: {
      en: 'Presented in a hand-blown traditional Ethiopian Berele glass decanter paired with a hand-turned Ethiopian olive wood dipper inside a sage linen keepsake box. Crafted for ceremonial gifting and Tej pouring.',
      am: 'በእጅ በተሠራ ባህላዊ የኢትዮጵያ ብርሌ እና ከወይራ እንጨት በተቀረጸ መቅጃ፣ በተጌጠ የሊነን ሳጥን ውስጥ የቀረበ። ለክብር ስጦታና ለባህላዊ ሥነ-ሥርዓት የተዘጋጀ።',
    },
    pairing: {
      en: 'Designed as the centerpiece of celebratory tables, ceremonial Tej pairings, and treasured hospitality gifts.',
      am: 'ለልዩ የበዓል ገበታዎች፣ ለጠጅ ሥነ-ሥርዓት እና ለተከበሩ የእንግዳ ስጦታዎች የተዘጋጀ።',
    },
    floralIntensity: 4,
    viscosity: 3,
    nectarPreset: {
      colorHex: '#D8830F',
      emissiveHex: '#8E4B05',
      attenuationHex: '#F6BA3D',
      roughness: 0.06,
      swatchHex: '#D8830F',
      shortLabel: {
        en: 'Berele Reserve',
        am: 'ንጉሣዊ ብርሌ',
      },
    },
  },
];

export const COPY = {
  en: {
    brand: 'TAZMA',
    brandNative: 'ጣዝማ',
    nav: {
      home: 'Home',
      story: 'Our Story',
      harvests: 'Harvests',
      rituals: 'Rituals',
      reviews: 'Reviews',
      cart: 'Bag',
    },
    hero: {
      eyebrow: 'Single-Origin Highland Nectar · 2,850m',
      headline: 'Crafted by Wild Highland Bees, Brought to Your Table.',
      subcopy:
        'Unheated, unfiltered raw honey cold-harvested from ancient Ethiopian cloud forests and sun-drenched Meskel meadows.',
      ctaPrimary: 'Explore Harvests',
      ctaSecondary: 'Watch Story',
      scrollCue: 'Scroll to taste',
    },
    heritage: {
      eyebrow: 'Delicious & Pure · Ethiopian Heritage',
      title: 'Three Millennia of Highland Beekeeping.',
      lead: 'In the misty highlands of Tigray, Gojjam, and Bale’s Harenna cloud forest, honey is never manufactured—it is revered. Our partner beekeepers suspend woven bamboo and cedar-bark hives high among endemic blossoms, harvesting strictly by hand after the golden Meskel rains.',
      body: 'Every batch of TAZMA is cold-extracted below hive temperature and never pasteurized or micro-filtered, preserving the living pollen, raw propolis, and crystalline floral bouquet unique to each mountain elevation.',
      cta: 'Inspect the 3D Harvest',
      frameCaption: 'Highland Apiary · 2,850m Elevation',
      metrics: [
        { value: '2,850m', label: 'Harvest Elevation' },
        { value: '100% Raw', label: 'Unfiltered & Unheated' },
        { value: '0°C Heat', label: 'Cold Centrifuged' },
        { value: 'Meskel', label: 'Wild Endemic Flora' },
      ],
    },
    inspector: {
      eyebrow: 'Interactive 3D Atelier',
      title: 'Inspect the Purity in Three Dimensions.',
      subtitle:
        'Drag to orbit the blown-glass vessel, sculpted beeswax honeycomb, and Ethiopian olive dipper. Switch harvests below to observe each nectar’s natural refractive hue.',
      controlsShow: 'Show Controls',
      controlsHide: 'Hide Controls',
      viewLabel: 'Camera',
      views: {
        atelier: 'Full Atelier',
        comb: 'Honeycomb',
        nectar: 'Nectar Core',
      },
      explodedLabel: 'Explode',
      varietalLabel: 'Nectar',
      dragHint: 'Drag to orbit · Scroll disabled on canvas for smooth page glide',
    },
    harvests: {
      eyebrow: 'Our Harvests · Small-Batch Reserve',
      title: 'Four Expressions of the Ethiopian Highlands.',
      subtitle:
        'Each numbered jar traces back to a single highland ridge and bloom season, bottled raw in Addis Ababa.',
      addToCart: 'Add to Bag',
      added: 'Added',
      quickView: 'Inspect',
      currency: 'ETB',
      originLabel: 'Origin',
      seasonLabel: 'Harvest',
      pairingLabel: 'Serving Ritual',
      floralLabel: 'Floral Aroma',
      viscosityLabel: 'Texture Density',
    },
    rituals: {
      eyebrow: 'Ethiopian Hospitality & Rituals',
      title: 'From Morning Buna to Ceremonial Berele.',
      items: [
        {
          index: '01',
          title: 'The Berele Pour',
          subtitle: 'Ceremonial Hospitality',
          description:
            'Traditionally reserved for honored guests, the round-bottomed Berele glass concentrates floral aromatics as golden highland honey meets warm spiced infusions or aged Tej.',
        },
        {
          index: '02',
          title: 'Highland Coffee Drizzle',
          subtitle: 'Buna Ceremony Pairing',
          description:
            'A half-spoon of dark Harenna Forest honey dissolved alongside freshly roasted Yirgacheffe coffee reveals shared notes of wild coffee blossom, smoked fig, and dark cacao.',
        },
        {
          index: '03',
          title: 'Dawn Raw Comb',
          subtitle: 'Living Mountain Nutrition',
          description:
            'Chewing cold-cut beeswax honeycomb at sunrise—paired with warm sourdough Himbasha or fresh Ayib—delivers intact royal pollen and unheated wild enzymes.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Voices Around the Table',
      title: 'Revered by Chefs, Sommeliers & Patrons.',
      quotes: [
        {
          quote:
            'The Tigray White Blossom melts on the palate like highland butter before opening into wild sage and pear. It transformed our tasting menu dessert course overnight.',
          author: 'Chef Selamawit Tadesse',
          role: 'Executive Chef, Zema Culinary House · Addis Ababa',
          metric: 'Featured on Seasonal Tasting Menu since 2025',
        },
        {
          quote:
            'In fifteen years curating single-origin honeys across East Africa and Europe, I have rarely tasted a Harenna forest harvest with this clarity, depth, and unmistakable coffee-blossom finish.',
          author: 'Dawit Mekonnen',
          role: 'Beverage Director & Tej Archivist · Bole Atelier',
          metric: '98/100 Internal Blind Cupping Score',
        },
        {
          quote:
            'We gifted the Royal Berele Reserve to visiting partners from Geneva and Tokyo. From the hand-blown glass silhouette to the olive wood dipper, it feels like Ethiopian craftsmanship elevated to true luxury.',
          author: 'Hanna Kebede',
          role: 'Founder, Kebede Architectural Studio · Addis Ababa',
          metric: '42 Corporate Gift Sets Ordered',
        },
      ],
    },
    footer: {
      tagline:
        'Single-origin artisanal Ethiopian highland honey. Harvested respectfully with mountain beekeeping cooperatives across Tigray, Gojjam, and Bale.',
      exploreTitle: 'Atelier',
      originsTitle: 'Highland Origins',
      origins: [
        'Atsbi Cliffs, Tigray · 2,780m',
        'Harenna Cloud Forest, Bale · 2,420m',
        'Simien & Gojjam Ridges · 2,850m',
        'Kaffa Biosphere Reserve · 2,150m',
      ],
      dispatchTitle: 'Harvest Dispatch',
      dispatchCopy:
        'Receive quiet notice when post-Meskel micro-lots are uncapped and bottled.',
      emailPlaceholder: 'you@domain.com',
      subscribeBtn: 'Join List',
      subscribedMsg: 'You are on the harvest list. Thank you.',
      address: 'Bole Medhanialem, Addis Ababa, Ethiopia',
      copyright: '© 2026 TAZMA Artisanal Honey. All rights reserved.',
    },
    cart: {
      title: 'Your Tasting Bag',
      emptyTitle: 'Your bag awaits its first harvest.',
      emptyCopy:
        'Explore our cold-harvested Ethiopian highland honeys and ceremonial Berele reserves.',
      browseBtn: 'Explore Harvests',
      freeDeliveryProgress: 'Complimentary Addis Ababa courier unlocked',
      freeDeliveryRemaining: 'Add {amount} ETB more for complimentary Addis Ababa courier',
      subtotal: 'Subtotal',
      delivery: 'Addis Courier',
      free: 'Complimentary',
      total: 'Total',
      proceedCheckout: 'Reserve & Checkout',
      backToBag: 'Back to Bag',
      checkoutTitle: 'Delivery Details',
      checkoutNote: 'Cash on Delivery or Telebirr upon courier arrival in Addis Ababa.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Abebe Bikila',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+251 911 000 000',
      addressLabel: 'Delivery Address',
      addressPlaceholder: 'Bole Sub-city, Street & Landmark',
      placeOrder: 'Confirm Harvest Order',
      confirmedTitle: 'Harvest Order Confirmed',
      confirmedSub: 'Preparing your cold-packed jars at our Addis Ababa Atelier.',
      orderRef: 'Order Reference',
      continueShopping: 'Return to Storefront',
    },
    storyModal: {
      eyebrow: 'Short Editorial Film · 03 Chapters',
      title: 'From Cloud Forest to Berele Glass',
      close: 'Close',
      chapters: [
        {
          num: '01',
          title: 'The Mist of Harenna & Tigray',
          duration: '0:45',
          text: 'At 2,850 meters above sea level, cool mountain air meets equatorial sun. Wild Becium grandiflorum, Meskel daisies, and endemic forest coffee trees bloom in brief, intense windows—producing nectar found nowhere else on Earth.',
        },
        {
          num: '02',
          title: 'Woven Hives & Gentle Hands',
          duration: '1:10',
          text: 'Generations of Ethiopian apiarists craft cylindrical hives from bamboo, clay, and aromatic olive bark. Bees forage freely without synthetic feed, sealing golden combs with pure mountain wax.',
        },
        {
          num: '03',
          title: 'Zero Heat, Pure Liquid Gold',
          duration: '0:55',
          text: 'We never heat or ultra-filter TAZMA. Every jar is gravity-strained through coarse linen at ambient highland temperature so living pollen grains, enzymes, and crystalline sweetness arrive intact.',
        },
      ],
    },
  },
  am: {
    brand: 'ጣዝማ',
    brandNative: 'TAZMA',
    nav: {
      home: 'መነሻ',
      story: 'ታሪካችን',
      harvests: 'ምርቶቻችን',
      rituals: 'ባህላችን',
      reviews: 'ምስክርነቶች',
      cart: 'ቅርጫት',
    },
    hero: {
      eyebrow: 'ከኢትዮጵያ ደጋማ ደኖች የተገኘ · 2,850 ሜትር',
      headline: 'በተፈጥሮ ተቀምሞ ወደ ገበታዎ የቀረበ ንጹህ የዱር ማር።',
      subcopy:
        'ሙቀት ያልነካውና ያልተጣራ ንጹህ የኢትዮጵያ የደጋ ማር፣ ከጥንታዊ የሀረና ደመናማ ደኖችና ከመስቀል አበባ መስኮች በእጅ የተሰበሰበ።',
      ctaPrimary: 'ምርቶችን ይመልከቱ',
      ctaSecondary: 'ታሪካችንን ይመልከቱ',
      scrollCue: 'ለመቅመስ ወደ ታች ይውረዱ',
    },
    heritage: {
      eyebrow: 'ንጹህ እና ጣፋጭ · የኢትዮጵያ ቅርስ',
      title: 'የሦስት ሺህ ዓመታት የደጋ ንብ እርባታ ጥበብ።',
      lead: 'በትግራይ፣ በጎጃም እና በባሌ ሀረና ደመናማ ደኖች ውስጥ ማር በፋብሪካ አይመረትም—በክብር ይሰበሰባል። አጋር ንብ አርቢዎቻችን ከቀርከሃና ከዛፍ ቅርፊት የተሠሩ ባህላዊ ቀፎዎችን በዱር አበቦች መካከል በመስቀል ከመስቀል ዝናብ በኋላ በጥንቃቄ ይቆርጣሉ።',
      body: 'እያንዳንዱ የጣዝማ ምርት ያለ ሙቀትና ያለ ከባድ ማጣሪያ ስለሚዘጋጅ፣ የተፈጥሮ የአበባ ዱቄት፣ ንጹህ ንጥረ ነገሮች እና የየአካባቢውን ልዩ መዓዛ ሳይቀንስ ወደ ገበታዎ ይደርሳል።',
      cta: 'የ3D ማር ምርመራን ይመልከቱ',
      frameCaption: 'የኢትዮጵያ ደጋ ቀፎ · 2,850 ሜትር ከፍታ',
      metrics: [
        { value: '2,850m', label: 'የምርት ከፍታ' },
        { value: '100% ንጹህ', label: 'ያልተጣራና ያልተቀቀለ' },
        { value: '0°C ሙቀት', label: 'በቀዝቃዛ ዘዴ የተዘጋጀ' },
        { value: 'አደይ አበባ', label: 'የዱር ሀገር በቀል አበቦች' },
      ],
    },
    inspector: {
      eyebrow: 'በይነተገናኝ 3D ማሳያ',
      title: 'ንጹህነቱን በሦስት አቅጣጫ ይመርምሩ።',
      subtitle:
        'የብርጭቆ ማሰሮውን፣ ባለ ስድስት ጎን የሰም ክፍሎቹን እና የወይራ እንጨት መቅጃውን በማዞር ይመልከቱ። ከታች የማር ዓይነቶችን በመቀየር የተፈጥሮ ቀለማቸውንና ብርሃናቸውን ይመልከቱ።',
      controlsShow: 'መቆጣጠሪያ አሳይ',
      controlsHide: 'መቆጣጠሪያ ደብቅ',
      viewLabel: 'እይታ',
      views: {
        atelier: 'ሙሉ እይታ',
        comb: 'የሰም እንጀራ',
        nectar: 'የማር ልብ',
      },
      explodedLabel: 'ክፍሎች',
      varietalLabel: 'የማር ዓይነት',
      dragHint: 'ለማዞር ይጎትቱ · የገጹ እንቅስቃሴ ሳይስተጓጎል',
    },
    harvests: {
      eyebrow: 'ምርቶቻችን · ውስን የወቅቱ ምርት',
      title: 'አራት ልዩ የኢትዮጵያ የደጋ ማር ዓይነቶች።',
      subtitle:
        'እያንዳንዱ ቁጥር የተሰጠው ጠርሙስ ከአንድ የተለየ የደጋ ተራራ እና የአበባ ወቅት ተሰብስቦ አዲስ አበባ ውስጥ በጥንቃቄ የታሸገ ነው።',
      addToCart: 'ወደ ቅርጫት ጨምር',
      added: 'ተጨምሯል',
      quickView: 'በዝርዝር ይዩ',
      currency: 'ብር',
      originLabel: 'መገኛ',
      seasonLabel: 'የምርት ወቅት',
      pairingLabel: 'የአቀራረብ ባህል',
      floralLabel: 'የአበባ መዓዛ',
      viscosityLabel: 'የማር ውፍረት',
    },
    rituals: {
      eyebrow: 'የኢትዮጵያ እንግዳ ተቀባይነትና ባህል',
      title: 'ከማለዳ ቡና እስከ ክብር ብርሌ ሥነ-ሥርዓት።',
      items: [
        {
          index: '01',
          title: 'የብርሌ አቀራረብ',
          subtitle: 'ባህላዊ እንግዳ ተቀባይነት',
          description:
            'ለተከበሩ እንግዶች የሚቀርበው ባህላዊው ብርሌ የደጋ ማርን ጥልቅ የአበባ መዓዛ ሰብስቦ በመያዝ ለጠጅና ለሞቀ የቅመም መጠጥ ልዩ ውበት ይሰጣል።',
        },
        {
          index: '02',
          title: 'ከቡና ሥነ-ሥርዓት ጎን',
          subtitle: 'የቡና እና የሀረና ማር ውህደት',
          description:
            'ከአዲስ የተቆላ የይርጋጨፌ ቡና ጎን ግማሽ ማንኪያ የሀረና ደን ጥቁር ማር ሲቀመስ የዱር ቡና አበባና የበለስ ጣዕምን በአስደናቂ ሁኔታ ያዋህዳል።',
        },
        {
          index: '03',
          title: 'የማለዳ ሰምና ማር',
          subtitle: 'ህያው የተፈጥሮ ምግብ',
          description:
            'በማለዳ ንጹህ የደጋ ሰምና ማርን ከሞቀ ሕምባሻ ወይም ከአይብ ጋር መመገብ ሙቀት ያልነካቸውን የተፈጥሮ ኢንዛይሞችና የአበባ ዱቄት ያስገኛል።',
        },
      ],
    },
    testimonials: {
      eyebrow: 'የደንበኞች ምስክርነት',
      title: 'በሼፎችና በማር አፍቃሪያን የተመሰከረለት።',
      quotes: [
        {
          quote:
            'የትግራይ ነጭ አበባ ጣዝማ ማር በምላስ ላይ እንደ ቅቤ ይቀልጣል፤ ቀጥሎም የዱር ጠበብ መዓዛውን ይገልጣል። የምግብ ዝርዝራችንን ጣዕም በአንድ ሌሊት ከፍ አድርጎታል።',
          author: 'ሼፍ ሰላማዊት ታደሰ',
          role: 'ዋና ሼፍ፣ ዜማ ካሊናሪ ሃውስ · አዲስ አበባ',
          metric: 'ከ2017 ዓ.ም ጀምሮ በልዩ ገበታ ላይ የቀረበ',
        },
        {
          quote:
            'በምሥራቅ አፍሪካና በአውሮፓ ለአሥራ አምስት ዓመታት የማር ዓይነቶችን ስመረምር፣ እንደ ሀረና ደን ጣዝማ ማር ጥርት ያለ የቡና አበባ ጣዕም ያለው እምብዛም አላጋጠመኝም።',
          author: 'ዳዊት መኮንን',
          role: 'የመጠጥ ባለሙያና የጠጅ ቅርስ ተመራማሪ · ቦሌ',
          metric: '98/100 የቅምሻ ውጤት',
        },
        {
          quote:
            'ከጄኔቫ እና ከቶኪዮ ለመጡ አጋሮቻችን የንጉሣዊ ብርሌ ስብስብን በስጦታ አበረከትን። ከእጅ ሥራ ብርሌው እስከ ወይራ እንጨት መቅጃው ድረስ የኢትዮጵያን ጥበብ በከፍተኛ ደረጃ ያሳያል።',
          author: 'ሀና ከበደ',
          role: 'መሥራች፣ ከበደ አርክቴክቸራል ስቱዲዮ · አዲስ አበባ',
          metric: '42 የድርጅት የክብር ስጦታዎች',
        },
      ],
    },
    footer: {
      tagline:
        'ንጹህ የኢትዮጵያ ደጋማ አካባቢዎች የዱር ማር። በትግራይ፣ በጎጃም እና በባሌ ከሚገኙ የንብ አርቢ ማኅበራት ጋር በአክብሮት የተሰበሰበ።',
      exploreTitle: 'ማውጫ',
      originsTitle: 'የምርት መገኛዎች',
      origins: [
        'አፅቢ ተራሮች፣ ትግራይ · 2,780 ሜ',
        'ሀረና ደመናማ ደን፣ ባሌ · 2,420 ሜ',
        'ሰሜንና ጎጃም ደጋ · 2,850 ሜ',
        'ካፋ የደን ክልል · 2,150 ሜ',
      ],
      dispatchTitle: 'የምርት መልዕክት',
      dispatchCopy: 'ከመስቀል በኋላ አዲስ ውስን ምርቶች ሲታሸጉ ቀድመው ይወቁ።',
      emailPlaceholder: 'you@domain.com',
      subscribeBtn: 'ይመዝገቡ',
      subscribedMsg: 'በዝርዝሩ ውስጥ ተመዝግበዋል። እናመሰግናለን።',
      address: 'ቦሌ መድኃኔዓለም፣ አዲስ አበባ፣ ኢትዮጵያ',
      copyright: '© 2026 ጣዝማ (TAZMA) ንጹህ የኢትዮጵያ ማር። መብቱ በሕግ የተጠበቀ ነው።',
    },
    cart: {
      title: 'የእርስዎ የማር ቅርጫት',
      emptyTitle: 'ቅርጫትዎ የመጀመሪያውን ማር እየጠበቀ ነው።',
      emptyCopy: 'ያለ ሙቀት የተዘጋጁ የኢትዮጵያ የደጋ ማር ዓይነቶቻችንን እና የብርሌ ስብስቦችን ይመልከቱ።',
      browseBtn: 'ምርቶችን ይመልከቱ',
      freeDeliveryProgress: 'በአዲስ አበባ ውስጥ ነፃ የማድረስ አገልግሎት ተከፍቷል',
      freeDeliveryRemaining: 'በአዲስ አበባ ነፃ ማድረስ ለማግኘት {amount} ብር ይጨምሩ',
      subtotal: 'ንዑስ ድምር',
      delivery: 'የአዲስ አበባ ማድረስ',
      free: 'ነፃ',
      total: 'ጠቅላላ ድምር',
      proceedCheckout: 'ትዕዛዝ ይቀጥሉ',
      backToBag: 'ወደ ቅርጫት ተመለስ',
      checkoutTitle: 'የማድረሻ መረጃ',
      checkoutNote: 'በአዲስ አበባ ውስጥ ሲደርስ በጥሬ ገንዘብ ወይም በቴሌብር መክፈል ይችላሉ።',
      nameLabel: 'ሙሉ ስም',
      namePlaceholder: 'አበበ ቢቂላ',
      phoneLabel: 'ስልክ ቁጥር',
      phonePlaceholder: '+251 911 000 000',
      addressLabel: 'የማድረሻ አድራሻ',
      addressPlaceholder: 'ቦሌ ክፍለ ከተማ፣ መንገድና ምልክት',
      placeOrder: 'ትዕዛዝ ያረጋግጡ',
      confirmedTitle: 'ትዕዛዝዎ ተረጋግጧል',
      confirmedSub: 'የማር ጠርሙሶችዎ በአዲስ አበባ ማዕከላችን በጥንቃቄ እየታሸጉ ነው።',
      orderRef: 'የትዕዛዝ ቁጥር',
      continueShopping: 'ወደ መደብሩ ተመለስ',
    },
    storyModal: {
      eyebrow: 'አጭር ታሪካዊ ቅኝት · 03 ምዕራፎች',
      title: 'ከደመናማ ደን እስከ ብርሌ ብርጭቆ',
      close: 'ዝጋ',
      chapters: [
        {
          num: '01',
          title: 'የሀረና እና የትግራይ ጉም',
          duration: '0:45',
          text: 'ከባሕር ጠለል በላይ 2,850 ሜትር ከፍታ ላይ ቀዝቃዛው የተራራ አየር ከሞቃት ፀሐይ ጋር ይገናኛል። የዱር ጠበብ፣ አደይ አበባ እና የጫካ ቡና አበቦች በዓለም ላይ በሌላ ቦታ የማይገኝ ልዩ ማር ያስገኛሉ።',
        },
        {
          num: '02',
          title: 'ባህላዊ ቀፎዎችና ጥንቁቅ እጆች',
          duration: '1:10',
          text: 'ለትውልዶች የዘለቁ የኢትዮጵያ ንብ አርቢዎች ከቀርከሃና ከወይራ ቅርፊት ቀፎዎችን ይሠራሉ። ንቦች በነፃነት ከዱር አበቦች በመቅሰም ወርቃማውን ሰም ይሞላሉ።',
        },
        {
          num: '03',
          title: 'ያለ ሙቀት፣ ንጹህ ወርቃማ ማር',
          duration: '0:55',
          text: 'ጣዝማ ማር በፍጹም አይቀቀልም ወይም በከባድ ማጣሪያ አያልፍም። እያንዳንዱ ጠርሙስ በተፈጥሮ የደጋ ሙቀት በንጹህ ጨርቅ ብቻ ተጠልሎ ህያው ንጥረ ነገሮቹን እንደያዘ ይታሸጋል።',
        },
      ],
    },
  },
} as const;

export function formatEtb(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  return lang === 'am' ? `${formatted} ብር` : `${formatted} ETB`;
}
