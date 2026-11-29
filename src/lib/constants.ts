export const BUSINESS = {
  name: "Depot Eatery",
  shortName: "Depot",
  address: "86 Federal Street, Auckland 1010, New Zealand",
  addressLine1: "86 Federal Street",
  addressLine2: "Auckland 1010, New Zealand",
  phone: "+64 9 363 7048",
  phoneDisplay: "09 363 7048",
  email: "hello@eatatdepot.co.nz",
  website: "https://depoteatery.co.nz",
  instagram: "https://www.instagram.com/depoteatery",
  facebook: "https://facebook.com/eatatdepot",
};

export const NAV_LINKS = [
  { label: "About Depot", href: "#about" },
  { label: "Signature Dishes", href: "#signature-dishes" },
  { label: "Our Menu", href: "#menu" },
  { label: "The Depot Experience", href: "#experience" },
  { label: "Customer Reviews", href: "#testimonials" },
  { label: "Visit Depot", href: "#visit" },
];

export type OpeningHoursEntry = {
  day: string;
  short: string;
  hours: string;
};

// Source: depoteatery.co.nz footer, "OPEN 7 DAYS"
export const OPENING_HOURS: OpeningHoursEntry[] = [
  { day: "Monday", short: "MON", hours: "7am – 9pm" },
  { day: "Tuesday", short: "TUE", hours: "7am – 9pm" },
  { day: "Wednesday", short: "WED", hours: "7am – 9pm" },
  { day: "Thursday", short: "THU", hours: "7am – 9pm" },
  { day: "Friday", short: "FRI", hours: "7am – 9pm" },
  { day: "Saturday", short: "SAT", hours: "11am – 9:30pm" },
  { day: "Sunday", short: "SUN", hours: "11am – 9pm" },
];

export type MenuItem = {
  name: string;
  price?: string;
  group?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  description: string;
  note?: string;
  items: MenuItem[];
};

// Source: depoteatery.co.nz, "Our Menu" (homepage), fetched 2026-11-29.
// Prices in NZD as published; not invented.
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    description: "Served 7am – 11am.",
    items: [
      { name: "Bacon & egg doona w/ rocket-fuel sauce", price: "16" },
      { name: "Beignets w/ passion fruit curd", price: "13" },
      { name: "Homemade muesli w/ stewed fruit and yoghurt", price: "12" },
    ],
  },
  {
    id: "raw-bar",
    label: "The Raw Bar",
    description: "Oysters, clams, and sashimi, opened and cut to order.",
    note: "All oysters & clams are subject to availability due to weather conditions and seasons.",
    items: [
      { group: "Oysters", name: "'Qyster' (Pacific) — Kerikeri", price: "9" },
      { group: "Oysters", name: "Te Matuku (Pacific) — Waiheke", price: "7.5" },
      { group: "Oysters", name: "Te Kouma (Pacific) — Coromandel", price: "7" },
      { group: "Oysters", name: "Mahurangi (Pacific) — Mahurangi", price: "7" },
      { group: "Oysters", name: "Orongo Bay (Pacific) — Russell", price: "6" },
      { group: "Oysters", name: "Marlborough (Pacific) — Marlborough", price: "7.5" },
      { group: "Oysters", name: "Parua Bay (Pacific) — Whangārei Heads", price: "7.5" },
      { group: "Oysters", name: "Pahi (Pacific) — Paparoa", price: "7" },
      { group: "Oysters", name: "Kawhia (Pacific) — Raglan", price: "8" },
      { group: "Clams", name: "'Cloudy Bay' tuatua — Marlborough", price: "5" },
      { group: "Clams", name: "Diamond shell — Marlborough", price: "4" },
      {
        group: "Sashimi",
        name: "Trevally w/ soy syrup, wasabi peas, kewpie mayo & basil",
        price: "26",
      },
      {
        group: "Ika Mata",
        name: "Trevally ika mata w/ gochujang dressing & taro chips",
        price: "28",
      },
    ],
  },
  {
    id: "charcuterie",
    label: "Charcuterie",
    description: "House-cured, built to share.",
    items: [
      {
        name: "Depot's pig head croquettes, wild pork salami, chorizo, pork lonzo, beef bresaola & duck liver parfait, w/ seeded sourdough crostini, cherry relish, egg mayo, cornichons",
        price: "50",
      },
      {
        name: "Pork rillette w/ cherry relish, cornichons & baguette",
        price: "24",
      },
    ],
  },
  {
    id: "small-share",
    label: "Small Share",
    description: "Order a selection and pass them round.",
    items: [
      { name: "Snapper sliders w/ pickled lemon mayo, watercress", price: "24" },
      { name: "Falafel w/ tomato kasundi, feta labneh & sunflower seeds", price: "21" },
      { name: "Wood-fired NZ green-lip mussels w/ chorizo butter", price: "23" },
      {
        name: "Grilled kahawai w/ spring greens, whipped goat cheese & miso butter sauce",
        price: "28",
      },
      { name: "Charred eggplant w/ pinenut tahini, coffee syrup", price: "24" },
      { name: "Grilled asparagus w/ kalamata olive mayo & toasted almonds", price: "24" },
      { name: "Fergus' bone marrow — wood roasted w/ parsley & shallot salad", price: "29" },
    ],
  },
  {
    id: "bigger-share",
    label: "Bigger Share",
    description: "Cooked over charcoal and hard wood, for the middle of the table.",
    items: [
      { name: "Skirt steak w/ tobacco onions, iceberg wedge, ranch dressing", price: "42" },
      { name: "Wood roasted lemon sole w/ brown butter, capers, lemon", price: "47" },
      {
        name: "Crisp pork hock w/ apple & horseradish salsa verde",
        price: "50",
      },
      {
        name: "Braised lamb neck w/ courgette pickles, smoked yoghurt, crispy chickpeas",
        price: "50",
      },
      {
        name: "Wood roasted half chicken w/ grilled radicchio salad, yoghurt",
        price: "48",
      },
    ],
  },
  {
    id: "sides",
    label: "On the Side",
    description: "Seasonal, simple, and built to share.",
    items: [
      { name: "Potato skins w/ pecorino, truffle oil", price: "16" },
      { name: "Heirloom tomatoes w/ ricotta salata, cashew cream", price: "20" },
      { name: "Baby cos w/ ranch dressing, sunflower seeds", price: "14" },
      { name: "Cucumber salad, avocado dressing, sumac pickled onions", price: "18" },
    ],
  },
];

export type SignatureDish = {
  title: string;
  note: string;
  image?: string;
  backDescription: string;
};

// Real Depot menu items. "Skirt Steak" and "Shared Plates" use real Depot
// photography (depoteatery.co.nz); "Freshly Shucked Oysters" and "Fergus'
// Bone Marrow" use licensed stock photos (Pexels) depicting the same dishes.
export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    title: "Skirt Steak",
    note: "Tobacco onions, iceberg wedge, ranch dressing.",
    image: "/images/depot-18.jpg",
    backDescription:
      "Fire-grilled steak, bold flavours, and the perfect balance of richness and freshness. A dish made to be enjoyed.",
  },
  {
    title: "Shared Plates",
    note: "Built for the middle of the table, not the edge of it.",
    image: "/images/depot-59.jpg",
    backDescription:
      "Good food tastes even better together. Gather around, share something delicious, and enjoy every moment.",
  },
  {
    title: "Freshly Shucked Oysters",
    note: "Nine varieties from around New Zealand, served simply.",
    image: "/images/pexels-oysters.jpg",
    backDescription:
      "A taste of New Zealand's coastline. Freshly opened oysters, served simply to let their natural flavours shine.",
  },
  {
    title: "Fergus' Bone Marrow",
    note: "Wood roasted, with parsley and shallot salad.",
    image: "/images/pexels-bone-marrow.jpg",
    backDescription:
      "Rich, wood-roasted bone marrow complemented by a fresh parsley and shallot salad. Simple, indulgent, and full of character.",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  isPlaceholder?: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Add a genuine, attributable guest review here before launch — this is a placeholder for layout purposes only.",
    author: "Placeholder review",
    isPlaceholder: true,
  },
  {
    quote:
      "Add a genuine, attributable guest review here before launch — this is a placeholder for layout purposes only.",
    author: "Placeholder review",
    isPlaceholder: true,
  },
  {
    quote:
      "Add a genuine, attributable guest review here before launch — this is a placeholder for layout purposes only.",
    author: "Placeholder review",
    isPlaceholder: true,
  },
];
