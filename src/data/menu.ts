export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description?: string;
  hotIced?: boolean;
  needsBusinessApproval?: boolean;
};

export type MenuAddOn = {
  id: string;
  name: string;
  price: number;
};

export type MenuCategory = {
  id: string;
  label: string;
  description?: string;
  note?: string;
  items: MenuItem[];
  addOns: MenuAddOn[];
};

export type Zenith = {
  brandPhrase: string;
  description: string;
  price: number;
  availability: string;
  note: string;
  techniques: string[];
};

export type MenuData = {
  categories: MenuCategory[];
  zenith: Zenith;
  footerNote: string;
  flags: {
    pricing: string;
    availability: string;
  };
};

export const MENU_DATA: MenuData = {
  footerNote: "All prices are exclusive of applicable taxes and service charges.",
  flags: {
    pricing: "Pricing flagged for business confirmation.",
    availability: "Availability flagged for business confirmation.",
  },
  categories: [
    {
      id: "stir",
      label: "STIR",
      description: "The initial movement: waking up the senses.",
      note: "Coffee selection: House blend, single origin or decaf.",
      items: [
        { id: "espresso", name: "Espresso (Hot/Iced)", price: 120, hotIced: true },
        { id: "americano", name: "Americano (Hot/Iced)", price: 140, hotIced: true },
        { id: "cortado", name: "Cortado", price: 140 },
        { id: "macchiato", name: "Macchiato", price: 140 },
        { id: "cappuccino", name: "Cappuccino (Hot/Iced)", price: 150, hotIced: true },
        { id: "latte", name: "Latte (Hot/Iced)", price: 160, hotIced: true },
        { id: "flat-white", name: "Flat White", price: 170 },
        { id: "vietnamese", name: "Vietnamese (Hot/Iced)", price: 200, hotIced: true },
        { id: "spanish", name: "Spanish (Hot/Iced)", price: 220, hotIced: true },
        { id: "cafe-mocha", name: "Cafe Mocha (Hot/Iced)", price: 250, hotIced: true },
      ],
      addOns: [
        { id: "add-decaf-rum-barrel", name: "Decaf / Rum Barrel", price: 40 },
        { id: "add-vanilla-hazelnut-caramel-irish", name: "Vanilla, Hazelnut, Caramel, Irish", price: 60 },
        { id: "add-alternative-milk", name: "Alternative Milk: Almond, Oats, Coconut", price: 100 },
      ],
    },
    {
      id: "ascent",
      label: "ASCENT",
      description: "Bitter sweet combinations for those who crave balance.",
      items: [
        { id: "cascara-tonic", name: "Cascara Tonic", price: 150 },
        { id: "caramel-sea-salt-latte", name: "Caramel Sea Salt Latte", price: 220 },
        { id: "honey-miso-latte", name: "Honey Miso Latte (Okiro Edition)", price: 240 },
        { id: "coconut-water-cold-foam-espresso", name: "Coconut Water with Cold Foam - Espresso", price: 240 },
        { id: "mont-blanc", name: "Mont Blanc (Okiro Edition)", price: 250 },
        { id: "berry-espresso-tonic", name: "Berry Espresso Tonic", price: 250 },
        { id: "orange-espresso-tonic", name: "Orange Espresso Tonic", price: 250 },
        { id: "honey-lemon-espresso-tonic", name: "Honey Lemon Espresso Tonic", price: 250 },
        { id: "iced-latte-vanilla-cold-foam-espresso", name: "Iced Latte with Vanilla Cold Foam - Espresso", price: 250 },
        {
          id: "coffee-picante",
          name: "Coffee Picante (Okiro Edition)",
          price: 250,
          description:
            "Cold brew concentrate + reduced pineapple juice + cilantro + jalapeño syrup.",
        },
        { id: "mont-berry-blush", name: "Mont Berry Blush (Okiro Edition)", price: 280 },
        { id: "rose-iced-latte-rose-cold-foam", name: "Rose Iced Latte with Rose Cold Foam (Okiro Edition)", price: 280 },
        { id: "green-sparks-espresso", name: "Green Sparks Espresso", price: 300 },
      ],
      addOns: [],
    },
    {
      id: "float",
      label: "FLOAT",
      description: "Light, indulgent and suspended in texture.",
      items: [
        {
          id: "affogato",
          name: "Affogato",
          price: 240,
          description:
            "Low sugar vanilla ice cream topped with coffee jelly, served with Coffee Saccharum.",
        },
        {
          id: "og-affogato",
          name: "OG Affogato",
          price: 320,
          description:
            "Madagascar vanilla gelato with lemon zest, sea salt and house blend espresso.",
        },
      ],
      addOns: [],
    },
    {
      id: "functional",
      label: "FUNCTIONAL DRINKS",
      description:
        "Sparkling espresso or matcha with collagen and monk fruit for a refreshing, beauty-forward drink.",
      items: [
        {
          id: "calm",
          name: "Calm",
          price: 240,
          description:
            "Decaf cortado with coconut milk, fresh turmeric, honey and black pepper for a rich, comforting moment of calm.",
          needsBusinessApproval: true,
        },
        {
          id: "focus-flow-state",
          name: "Focus Flow State",
          price: 250,
          description:
            "Cold brew infused with L-Theanine for calm, sustained clarity and focused energy.",
          needsBusinessApproval: true,
        },
        {
          id: "inner-bloom",
          name: "Inner Bloom",
          price: 280,
          description:
            "An iced latte with acacia fiber and monk fruit, crafted to support gut health.",
          needsBusinessApproval: true,
        },
        {
          id: "stress-shield",
          name: "Stress Shield",
          price: 300,
          description:
            "Dark cacao mocha infused with ashwagandha for a warm, grounding reset.",
          needsBusinessApproval: true,
        },
        { id: "radiance-espresso", name: "Radiance - Espresso", price: 320 },
        { id: "radiance-matcha", name: "Radiance - Matcha", price: 350 },
        {
          id: "breathe",
          name: "Breathe",
          price: 350,
          description:
            "An earthy almond milk cappuccino infused with cordyceps for steady energy.",
        },
        {
          id: "strength-forge",
          name: "Strength Forge",
          price: 350,
          description:
            "Protein-infused cold brew with monk fruit, crafted for strength, recovery and sustained energy. 10g protein per cup.",
          needsBusinessApproval: true,
        },
      ],
      addOns: [],
    },
    {
      id: "cold-brew",
      label: "COLD BREW",
      items: [
        { id: "cold-brew-on-ice", name: "Cold Brew on Ice", price: 180 },
        { id: "orange-cold-brew", name: "Orange Cold Brew", price: 220 },
        { id: "cold-brew-vanilla-cold-foam", name: "Cold Brew with Vanilla Cold Foam", price: 220 },
        { id: "rum-barrel-aged-cold-brew", name: "Rum Barrel Aged Cold Brew (24hrs)", price: 230 },
        { id: "ginger-ale-cold-brew", name: "Ginger Ale Cold Brew", price: 240 },
        { id: "cold-brew-tonic-water", name: "Cold Brew Tonic Water", price: 240 },
        { id: "lychee-cold-brew", name: "Lychee Cold Brew", price: 240 },
        {
          id: "rum-barrel-cold-brew-salted-caramel",
          name: "Rum Barrel Cold Brew (24hr) topped with Salted Caramel Cold Foam",
          price: 240,
        },
        { id: "berry-cold-brew-tonic", name: "Berry Cold Brew Tonic", price: 250 },
        { id: "japanese-drip-cold-brew-8hr", name: "8hr Japanese Drip Cold Brew", price: 250 },
        { id: "cold-brew-blueberry-cranberry", name: "Cold Brew with Blueberry and Cranberry Juice", price: 250 },
        { id: "cold-brew-yuzu-tea-foam", name: "Cold Brew with Yuzu Tea Foam", price: 280 },
      ],
      addOns: [],
    },
  ],
  zenith: {
    brandPhrase: "Brewed with Passion, Poured with Purpose",
    description:
      "Hand-brewed using traditional Japanese brewing methods, crafted one cup at a time to highlight the coffee's true character.",
    price: 220,
    availability: "Choose hot or iced.",
    note: "Ask your server for the freshest specialty Indian coffees.",
    techniques: [
      "AeroPress",
      "French Press",
      "Pour Over V60",
      "Syphon",
      "Kalita",
      "Clever Dripper",
      "Chemex",
      "Origami",
      "Moka Pot",
    ],
  },
};

export default MENU_DATA;

