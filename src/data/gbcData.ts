export type PageId = 'home' | 'menu' | 'story' | 'catering';
export type OutletId = 'vijay-nagar' | 'scheme-140';
export type DietaryTag = 'veg' | 'eggetarian' | 'vegan-friendly';
export type PizzaSize = '12"' | '16"' | '20"';
export type MenuCategory =
  | 'Classic New York'
  | 'Gourmet & Specialty'
  | 'Weekend Neapolitan'
  | 'Garlic Breads & Sides'
  | 'Artisanal Pastas'
  | 'Desserts & Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  dietary: DietaryTag;
  /** Single flat price for non-pizza items, or Weekend Neapolitan (11" sourdough) */
  price?: number;
  /** Size-based pricing for 12", 16", 20" NY pizzas */
  prices?: Record<PizzaSize, number>;
  image?: string;
  featured?: boolean;
  halfEligible?: boolean;
  cheeseBlend?: string;
  sauceNote?: string;
  weekendOnly?: boolean;
  specialtyBadge?: string;
  imageFocus?: string;
  availableOutlets: OutletId[];
}

export interface OutletInfo {
  id: OutletId;
  name: string;
  shortName: string;
  badge: string;
  address: string;
  landmark: string;
  phones: string[];
  hours: string;
  vibe: string;
  amenities: string[];
  mapsUrl: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  rating: number;
  quote: string;
}

export const IMAGES = {
  heroPull: '/src/assets/images/hero_ny_pizza_pull_1796718787107.jpg',
  trioMushrooms: '/src/assets/images/pizza_trio_mushrooms_1796718787137.jpg',
  fiveCheese: '/src/assets/images/pizza_five_cheese_1796718787585.jpg',
  weekendNeapolitan: '/src/assets/images/pizza_weekend_neapolitan_1796718787155.jpg',
  nyCheesecake: '/src/assets/images/dessert_ny_cheesecake_1796718787440.jpg',
  pizzeriaInterior: '/src/assets/images/interior_gbc_pizzeria_1796718788604.jpg',
  igHeroRealPizza: '/assets/instagram/ig_hero_pizza.jpg',
  igOvenPestoPaneer: '/assets/instagram/ig_post_1.jpg',
  igDiningFriends: '/assets/instagram/ig_post_2.jpg',
  igQuotePoster: '/assets/instagram/ig_post_3.jpg',
  igArrabbiataPasta: '/assets/instagram/ig_post_4.jpg',
  igTiramisu: '/assets/instagram/ig_post_5.jpg',
  igBoxesTileWall: '/assets/instagram/ig_post_6.jpg',
};

export interface InstagramPostItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  tag: string;
  url: string;
}

export const INSTAGRAM_GALLERY: InstagramPostItem[] = [
  {
    id: 'ig-1',
    image: IMAGES.igOvenPestoPaneer,
    title: 'Fresh From the Deck Oven',
    caption: 'A little peek behind the scenes at GBC — blistered crust straight off our stone oven deck.',
    tag: 'Behind the Scenes',
    url: 'https://www.instagram.com/thegroundbakingco/',
  },
  {
    id: 'ig-2',
    image: IMAGES.igDiningFriends,
    title: 'Indore’s Thin-Crust Hangout',
    caption: 'Hand-stretched slices shared warm at our signature red-and-white tiled counter.',
    tag: 'Dine-In',
    url: 'https://www.instagram.com/thegroundbakingco/',
  },
  {
    id: 'ig-3',
    image: IMAGES.igArrabbiataPasta,
    title: 'Arrabbiata Pasta & Herb Toast',
    caption: 'Must-try comfort pasta tossed in bright San Marzano chilli tomato sauce with parmesan.',
    tag: 'Pasta Specialty',
    url: 'https://www.instagram.com/thegroundbakingco/',
  },
  {
    id: 'ig-4',
    image: IMAGES.igTiramisu,
    title: 'House Specialty Tiramisu',
    caption: 'Sorry, can’t talk. Busy falling for espresso-soaked layers and whipped mascarpone cream.',
    tag: 'Dessert Specialty',
    url: 'https://www.instagram.com/thegroundbakingco/',
  },
  {
    id: 'ig-5',
    image: IMAGES.igBoxesTileWall,
    title: 'Popeye & Paneer Party Boxes',
    caption: 'Oven-hot boxes stacked and ready for Indore’s house parties and office lunch spreads.',
    tag: 'Party Boxes',
    url: 'https://www.instagram.com/thegroundbakingco/',
  },
  {
    id: 'ig-6',
    image: IMAGES.igQuotePoster,
    title: 'Order Direct from GBC',
    caption: 'You can’t make everyone happy — but you can always make a 20" GBC pizza order happen.',
    tag: '@thegroundbakingco',
    url: 'https://www.instagram.com/thegroundbakingco/',
  },
];

export const OUTLETS: OutletInfo[] = [
  {
    id: 'vijay-nagar',
    name: 'Vijay Nagar (Flagship)',
    shortName: 'Vijay Nagar',
    badge: 'Flagship Dine-In',
    address: '294 BG Scheme No. 54, near Simis Bakery, Vijay Nagar, Indore 452010',
    landmark: 'Near Simis Bakery, Scheme No. 54',
    phones: ['+91 731 491 2718'],
    hours: '12:30 PM – 11:00 PM (Daily)',
    vibe: 'Full dine-in (indoor & outdoor), casual neighborhood hangout vibe, open dough-stretching counter.',
    amenities: ['Indoor & Outdoor Seating', 'Free Wi-Fi', 'Wheelchair Accessible', 'Dedicated Parking'],
    mapsUrl: 'https://maps.google.com/?q=The+Groundbaking+Co+294+BG+Scheme+54+Vijay+Nagar+Indore',
  },
  {
    id: 'scheme-140',
    name: 'Scheme No. 140 / Greater Brajeshwari',
    shortName: 'Greater Brajeshwari',
    badge: 'Express & Outdoor Hub',
    address: 'Shop No. 2, 450, behind Kerala Bakery, Sector A, Greater Brajeshwari, Indore 452016',
    landmark: 'Behind Kerala Bakery, Sector A',
    phones: ['+91 731 429 2956', '+91 88260 26661'],
    hours: '12:30 PM – 11:00 PM (Daily)',
    vibe: 'Express direct-pickup hub with breezy outdoor bench seating right off Pipliyahana.',
    amenities: ['Express Takeaway Hub', 'Outdoor Bench Seating', 'Pet-Friendly Patio', 'Easy Parking'],
    mapsUrl: 'https://maps.google.com/?q=The+Groundbaking+Co+Greater+Brajeshwari+Indore',
  },
];

export const SIZE_SPECS: Array<{
  size: PizzaSize;
  title: string;
  slices: number;
  feeds: string;
  tag: string;
  halfAndHalf: boolean;
  description: string;
}> = [
  {
    size: '12"',
    title: '12" Regular',
    slices: 6,
    feeds: 'Feeds 2',
    tag: 'Date night or solo feast',
    halfAndHalf: false,
    description: 'Crisp hand-stretched NY pie folded fresh out of our cast-iron deck oven.',
  },
  {
    size: '16"',
    title: '16" Large',
    slices: 8,
    feeds: 'Feeds 3–4',
    tag: 'Unlocks Half-and-Half customization',
    halfAndHalf: true,
    description: 'Our classic sharing pie — pair two distinct flavours across one single crust.',
  },
  {
    size: '20"',
    title: '20" Giant GBC Monster',
    slices: 10,
    feeds: 'Feeds 6–8',
    tag: "Central India's showstopper",
    halfAndHalf: true,
    description: 'Twenty inches of foldable New York legend. Built for house parties and big tables.',
  },
];

export const SEVEN_CHEESES = [
  {
    name: 'Fresh Mozzarella',
    origin: 'Milky Pull & Stretch',
    role: 'Forms the molten, clean-stretching foundation on every New York and Neapolitan bake.',
  },
  {
    name: 'Aged Cheddar',
    origin: 'Sharp Tangy Depth',
    role: 'Adds rich savory umami and golden blistered spots around the outer edge.',
  },
  {
    name: 'Dutch-Style Gouda',
    origin: 'Buttery Sweetness',
    role: 'Balances bright tomato acidity with a subtle caramelised, nutty melt.',
  },
  {
    name: 'Artisanal Feta',
    origin: 'Briny Crumble',
    role: 'Crown topping on our Greek Pizza for salty contrast against olives and herbs.',
  },
  {
    name: 'Whipped Ricotta',
    origin: 'Cloudy Creaminess',
    role: 'Dolloped generously across our Pizza Bianca and 5 Cheese specialty pies.',
  },
  {
    name: 'Emmental',
    origin: 'Alpine Nutty Melt',
    role: 'Delivers gentle floral complexity and silky browning in multi-cheese blends.',
  },
  {
    name: 'Grated Parmesan',
    origin: 'Aged Crystallised Finish',
    role: 'Finished right as pies leave the deck oven for crisp aromatic savoriness.',
  },
];

export const PASTA_SHAPES = ['Spaghetti', 'Penne', 'Fusilli'] as const;
export const PASTA_SAUCES = [
  'Arrabbiata (No Onion/Garlic Tomato)',
  'Creamy Alfredo',
  'Velvet Pink Sauce',
  'Classic Aglio E Olio',
  'House Basil Pesto',
] as const;

export const MENU_ITEMS: MenuItem[] = [
  // --- Classic New York-Style Pizzas ---
  {
    id: 'ny-margherita',
    name: 'Margherita',
    category: 'Classic New York',
    description: 'No-onion, no-garlic fresh crushed San Marzano herb tomato sauce, creamy mozzarella, and torn sweet basil.',
    dietary: 'vegan-friendly',
    prices: { '12"': 390, '16"': 680, '20"': 990 },
    image: IMAGES.heroPull,
    halfEligible: true,
    sauceNote: 'Vegan mozzarella swap available on request',
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-all-time-fav',
    name: 'All Time Favourite',
    category: 'Classic New York',
    description: 'Sweet corn, crisp bell peppers, caramelised red paprika, and double mozzarella on our signature NY crust.',
    dietary: 'veg',
    prices: { '12"': 440, '16"': 760, '20"': 1120 },
    image: IMAGES.heroPull,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-roasted-garlic',
    name: 'Roasted Garlic',
    category: 'Classic New York',
    description: 'Slow-confit whole roasted garlic cloves, charred chillies, fresh oregano, and golden mozzarella.',
    dietary: 'vegan-friendly',
    prices: { '12"': 430, '16"': 740, '20"': 1090 },
    image: IMAGES.fiveCheese,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-mad-mushrooms',
    name: 'Mad Mushrooms',
    category: 'Classic New York',
    description: 'Pan-seared cremini and button mushrooms, cracked black pepper, thyme, and fresh mozzarella.',
    dietary: 'vegan-friendly',
    prices: { '12"': 460, '16"': 790, '20"': 1160 },
    image: IMAGES.trioMushrooms,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-popeye',
    name: 'Popeye Pizza',
    category: 'Classic New York',
    description: 'Wilted baby spinach, crisp broccoli florets, toasted garlic butter glaze, mushrooms, and creamy ricotta-mozzarella.',
    dietary: 'veg',
    prices: { '12"': 460, '16"': 790, '20"': 1160 },
    image: IMAGES.igBoxesTileWall,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-the-local',
    name: 'The Local',
    category: 'Classic New York',
    description: 'Indore crowd pleaser: spiced cottage cheese cubes, charred capsicum, crisp onions, and tangy tomato herb base.',
    dietary: 'veg',
    prices: { '12"': 480, '16"': 820, '20"': 1210 },
    image: IMAGES.igOvenPestoPaneer,
    imageFocus: 'object-top',
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-all-in',
    name: 'All In',
    category: 'Classic New York',
    description: 'Bell peppers, black olives, sweet corn, jalapeños, mushrooms, and red paprika baked over NY thin crust.',
    dietary: 'vegan-friendly',
    prices: { '12"': 490, '16"': 850, '20"': 1240 },
    image: IMAGES.heroPull,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-4-cheese',
    name: '4 Cheese',
    category: 'Classic New York',
    description: 'Mozzarella, aged cheddar, gouda, and parmesan melted into a bubbling golden blistered layer.',
    dietary: 'veg',
    prices: { '12"': 510, '16"': 880, '20"': 1290 },
    image: IMAGES.fiveCheese,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-the-works',
    name: 'The Works',
    category: 'Classic New York',
    description: 'Our signature loaded house pie: roasted mushrooms, olives, sun-dried tomatoes, sweet peppers, jalapeños & double mozzarella.',
    dietary: 'veg',
    prices: { '12"': 520, '16"': 890, '20"': 1320 },
    image: IMAGES.heroPull,
    featured: true,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'ny-breakfast',
    name: 'Breakfast Pizza',
    category: 'Classic New York',
    description: 'Rich baked farm eggs nestled on creamy mozzarella, aged cheddar, chives, and cracked Tellicherry pepper (contains egg).',
    dietary: 'eggetarian',
    prices: { '12"': 490, '16"': 840, '20"': 1230 },
    image: IMAGES.fiveCheese,
    halfEligible: true,
    availableOutlets: ['vijay-nagar'],
  },

  // --- Gourmet & Specialty Pizzas ---
  {
    id: 'gourmet-trio-mushrooms',
    name: 'Trio of Mushrooms',
    category: 'Gourmet & Specialty',
    description: 'Cremini, button, and shiitake mushrooms over a vibrant house basil pesto base, mozzarella, and parmesan.',
    dietary: 'veg',
    prices: { '12"': 540, '16"': 920, '20"': 1360 },
    image: IMAGES.trioMushrooms,
    featured: true,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'gourmet-bianca',
    name: 'Pizza Bianca',
    category: 'Gourmet & Specialty',
    description: 'No-tomato white pie layered with whipped ricotta, mozzarella, emmental, thyme, and cold-pressed olive oil.',
    dietary: 'veg',
    prices: { '12"': 510, '16"': 870, '20"': 1280 },
    image: IMAGES.fiveCheese,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'gourmet-greek',
    name: 'Greek Pizza',
    category: 'Gourmet & Specialty',
    description: 'Crumbled artisanal feta, Kalamata olives, blistered cherry tomatoes, red onion, and Mediterranean oregano.',
    dietary: 'veg',
    prices: { '12"': 530, '16"': 900, '20"': 1330 },
    image: IMAGES.trioMushrooms,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'gourmet-5-cheese',
    name: '5 Cheese Pizza',
    category: 'Gourmet & Specialty',
    description: 'Mozzarella, aged cheddar, gouda, creamy ricotta dollops, and shaved parmesan with black pepper honey drizzle.',
    dietary: 'veg',
    prices: { '12"': 560, '16"': 950, '20"': 1420 },
    image: IMAGES.fiveCheese,
    featured: true,
    halfEligible: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },

  // --- Weekend Exclusive Neapolitan Pizzas (Fri–Sun Only) ---
  {
    id: 'neo-margherita',
    name: 'Neapolitan Margherita',
    category: 'Weekend Neapolitan',
    description: '48-hour naturally leavened sourdough cornicione, crushed San Marzano tomatoes, fior di latte mozzarella, fresh basil.',
    dietary: 'veg',
    price: 540,
    image: IMAGES.weekendNeapolitan,
    weekendOnly: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'neo-bianca',
    name: 'Neapolitan Bianca',
    category: 'Weekend Neapolitan',
    description: 'Blistered airy sourdough crust with whipped ricotta, mozzarella, aged parmesan, cracked pepper, and lemon zest.',
    dietary: 'veg',
    price: 580,
    image: IMAGES.fiveCheese,
    weekendOnly: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'neo-truffle-funghi',
    name: 'Sourdough Funghi & Basil',
    category: 'Weekend Neapolitan',
    description: 'Charred wild mushroom medley, house pesto swirl, and extra-virgin olive oil on fermented sourdough.',
    dietary: 'veg',
    price: 620,
    image: IMAGES.trioMushrooms,
    weekendOnly: true,
    availableOutlets: ['vijay-nagar'],
  },
  {
    id: 'neo-seasonal-chilli',
    name: 'Sourdough Hot Honey & Jalapeño',
    category: 'Weekend Neapolitan',
    description: 'Weekend seasonal drop with blistered tomatoes, pickled jalapeños, mozzarella, and wildflower chilli honey.',
    dietary: 'veg',
    price: 610,
    image: IMAGES.weekendNeapolitan,
    weekendOnly: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },

  // --- Garlic Breads, Salads & Sides ---
  {
    id: 'side-classic-gb',
    name: 'Classic Herb Garlic Bread',
    category: 'Garlic Breads & Sides',
    description: 'Stone-baked sourdough baton brushed with parsley-garlic butter and sea salt.',
    dietary: 'vegan-friendly',
    price: 190,
    image: IMAGES.igArrabbiataPasta,
    imageFocus: 'object-top',
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'side-cheese-gb',
    name: 'Cheese Garlic Bread',
    category: 'Garlic Breads & Sides',
    description: 'Toasted artisan loaf loaded with mozzarella, aged cheddar, and warm herb butter.',
    dietary: 'veg',
    price: 250,
    image: IMAGES.fiveCheese,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'side-garden-salad',
    name: 'GBC Special Garden Salad',
    category: 'Garlic Breads & Sides',
    description: 'Crisp iceberg, arugula, cherry tomatoes, olives, feta crumble, and lemon-oregano vinaigrette.',
    dietary: 'veg',
    price: 290,
    image: IMAGES.pizzeriaInterior,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'side-truffle-fries',
    name: 'Truffle Fries',
    category: 'Garlic Breads & Sides',
    description: 'Hand-cut crispy skin-on fries tossed with truffle oil, parmesan snow, and parsley.',
    dietary: 'veg',
    price: 270,
    image: IMAGES.igDiningFriends,
    imageFocus: 'object-bottom',
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'side-peri-fries',
    name: 'Peri-Peri Fries',
    category: 'Garlic Breads & Sides',
    description: 'Crisp golden fries dusted in house smoky peri-peri spice with cooling herb ranch dip.',
    dietary: 'vegan-friendly',
    price: 220,
    image: IMAGES.igDiningFriends,
    imageFocus: 'object-bottom',
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'side-house-dips',
    name: 'House Dips Trio',
    category: 'Garlic Breads & Sides',
    description: 'Herb garlic aioli, roasted chilli marinara, and basil pesto cream for crust dipping.',
    dietary: 'veg',
    price: 140,
    image: IMAGES.pizzeriaInterior,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },

  // --- Artisanal Pastas ---
  {
    id: 'pasta-arrabbiata',
    name: 'Artisanal Pasta — Arrabbiata',
    category: 'Artisanal Pastas',
    description: 'Choice of Spaghetti, Penne, or Fusilli tossed in bright onion- & garlic-free San Marzano chilli tomato sauce.',
    dietary: 'vegan-friendly',
    price: 380,
    image: IMAGES.igArrabbiataPasta,
    specialtyBadge: 'Pasta Specialty',
    featured: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'pasta-alfredo',
    name: 'Artisanal Pasta — Creamy Alfredo',
    category: 'Artisanal Pastas',
    description: 'Silky parmesan and butter cream emulsion with cracked black pepper and toasted garlic bread.',
    dietary: 'veg',
    price: 410,
    image: IMAGES.igArrabbiataPasta,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'pasta-pink',
    name: 'Artisanal Pasta — Velvet Pink Sauce',
    category: 'Artisanal Pastas',
    description: 'Balanced marriage of fresh herb marinara and velvety cream, finished with aged parmesan.',
    dietary: 'veg',
    price: 410,
    image: IMAGES.igArrabbiataPasta,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'pasta-aglio',
    name: 'Artisanal Pasta — Aglio E Olio',
    category: 'Artisanal Pastas',
    description: 'Slow-infused olive oil, golden toasted garlic slivers, chilli flakes, and flat-leaf parsley.',
    dietary: 'vegan-friendly',
    price: 370,
    image: IMAGES.igArrabbiataPasta,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'pasta-pesto',
    name: 'Artisanal Pasta — House Basil Pesto',
    category: 'Artisanal Pastas',
    description: 'Stone-ground fresh sweet basil, pine nuts, cold-pressed olive oil, and aged parmesan.',
    dietary: 'veg',
    price: 430,
    image: IMAGES.igArrabbiataPasta,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },

  // --- Desserts & Beverages ---
  {
    id: 'des-tiramisu',
    name: 'Classic House Tiramisu',
    category: 'Desserts & Beverages',
    description: 'Small-batch layered espresso-soaked savoiardi, whipped mascarpone cream, and dark Belgian cocoa in a takeaway cube.',
    dietary: 'veg',
    price: 330,
    image: IMAGES.igTiramisu,
    imageFocus: 'object-bottom',
    specialtyBadge: 'House Specialty',
    featured: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'des-ny-cheesecake',
    name: 'Baked New York Cheesecake',
    category: 'Desserts & Beverages',
    description: 'Dense, velvety slow-baked cheesecake on a toasted biscuit crust with caramelized golden top.',
    dietary: 'veg',
    price: 310,
    image: IMAGES.nyCheesecake,
    specialtyBadge: 'House Specialty',
    featured: true,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'des-nutella-cheesecake',
    name: 'Nutella Baked Cheesecake',
    category: 'Desserts & Beverages',
    description: 'Marbled hazelnut chocolate cheesecake topped with warm Nutella drizzle and roasted hazelnuts.',
    dietary: 'veg',
    price: 340,
    image: IMAGES.nyCheesecake,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'des-american-waffles',
    name: 'Classic American Waffles',
    category: 'Desserts & Beverages',
    description: 'Crisp-edged golden waffles served with whipped butter, maple syrup, and dark chocolate sauce.',
    dietary: 'veg',
    price: 260,
    image: IMAGES.nyCheesecake,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'bev-cold-coffee',
    name: 'House Cold Coffee',
    category: 'Desserts & Beverages',
    description: 'Double-shot dark roast espresso shaken chilled with thick cream and Madagascar vanilla.',
    dietary: 'veg',
    price: 190,
    image: IMAGES.pizzeriaInterior,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'bev-frappe',
    name: 'Belgian Mocha Frappe',
    category: 'Desserts & Beverages',
    description: 'Blended dark chocolate and espresso ice frappe finished with cocoa dust.',
    dietary: 'veg',
    price: 220,
    image: IMAGES.pizzeriaInterior,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'bev-monster-shake',
    name: 'Monster Oreo & Brownie Shake',
    category: 'Desserts & Beverages',
    description: 'Thick hand-spun milkshake crowned with crushed cookies and warm brownie chunks.',
    dietary: 'veg',
    price: 260,
    image: IMAGES.igTiramisu,
    imageFocus: 'object-bottom',
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
  {
    id: 'bev-mocktail',
    name: 'Blood Orange & Basil Cooler',
    category: 'Desserts & Beverages',
    description: 'Sparkling citrus refresher muddled with fresh basil leaves from our kitchen garden.',
    dietary: 'vegan-friendly',
    price: 180,
    image: IMAGES.pizzeriaInterior,
    availableOutlets: ['vijay-nagar', 'scheme-140'],
  },
];

export const GUEST_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Aarav Shrivastava',
    neighborhood: 'Vijay Nagar, Indore',
    rating: 5,
    quote:
      'Ordered the 20" Giant GBC Monster Half & Half with The Works and Trio of Mushrooms. The crust actually folds like a real Manhattan slice and stays crisp to the last bite.',
  },
  {
    id: 'r2',
    author: 'Nandini Kulkarni',
    neighborhood: 'Scheme No. 78',
    rating: 5,
    quote:
      'Knowing their tomato sauce is completely onion- and garlic-free means my whole family can eat together without compromise — and the tomato brightness is unreal.',
  },
  {
    id: 'r3',
    author: 'Rohan Patidar',
    neighborhood: 'Palasia',
    rating: 5,
    quote:
      'The Friday-to-Sunday Neapolitan sourdough drop is worth setting a reminder for. Blistered airy crust and the Baked NY Cheesecake afterwards is non-negotiable.',
  },
  {
    id: 'r4',
    author: 'Meera & Kabir Joshi',
    neighborhood: 'Greater Brajeshwari',
    rating: 5,
    quote:
      'Picked up a 20" 5 Cheese pizza straight from the Scheme 140 outlet for movie night. Easily feeds six hungry friends and beats every delivery chain in town.',
  },
  {
    id: 'r5',
    author: 'Siddharth Verma',
    neighborhood: 'Saket Nagar',
    rating: 5,
    quote:
      'Three consecutive Zomato Best Pizzeria wins make complete sense once you taste the 00 flour crust. Cozy wood-and-brick vibe in Vijay Nagar too.',
  },
  {
    id: 'r6',
    author: 'Ananya Chhabra',
    neighborhood: 'Bhawarkua',
    rating: 5,
    quote:
      'Trio of Mushrooms with the house basil pesto base plus Nutella Baked Cheesecake is our weekend ritual. Ordering direct saves a noticeable chunk on big orders.',
  },
];

export const CATERING_PACKAGES = [
  {
    id: 'cat-house-party',
    dateLabel: 'House Parties · 10–25 Guests',
    title: '20" Monster Party Boxes',
    description:
      'Custom mix of 20" Giant NY Pies (up to Half & Half per box), Cheese Garlic Bread trays, and house dips packed oven-hot.',
    image: IMAGES.igBoxesTileWall,
  },
  {
    id: 'cat-corporate',
    dateLabel: 'Offices & Birthdays · 25–60 Guests',
    title: 'Garlic Bread & Pasta Spreads',
    description:
      'Full-table spreads pairing our 16" & 20" New York classics with baked Penne Pink Sauce, Truffle Fries, and Garden Salads.',
    image: IMAGES.pizzeriaInterior,
  },
  {
    id: 'cat-dessert',
    dateLabel: 'Celebrations · Custom Platters',
    title: 'Baked Cheesecake Platters',
    description:
      'Whole sliced Baked New York & Nutella Cheesecakes alongside American Waffles and cold-brewed coffee dispensers.',
    image: IMAGES.nyCheesecake,
  },
];
