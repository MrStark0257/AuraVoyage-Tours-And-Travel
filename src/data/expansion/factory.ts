import { Hotel, Restaurant, Refreshment, TourPackage } from '../../types';

/* ------------------------------------------------------------------
   Photo pools. The site reuses its existing Unsplash photos, grouped by
   what they show, so new entries get a picture that fits their category.
   ------------------------------------------------------------------ */
const POOLS = {
  // Stays
  resort: ['1540541338287-41700207dee6', '1571896349842-33c89424de2d', '1582719478250-c89cae4dc85b', '1571003123894-1f0594d2b5d9', '1566073771259-6a8506099945'],
  room: ['1582719508461-905c673771fd', '1578683010236-d716f9a3f461', '1596394516093-501ba68a0ba6', '1542314831-068cd1dbfeeb'],
  hostel: ['1555854877-bab0e564b8d5', '1596394516093-501ba68a0ba6', '1564507592333-c60657eea523', '1542314831-068cd1dbfeeb'],
  villa: ['1512917774080-9991f1c4c750', '1564013799919-ab600027ffc6', '1571896349842-33c89424de2d'],
  chalet: ['1626621341517-bbf3d9990a23', '1486870591958-9b9d0d1dda99', '1584132967334-10e028bd69f7', '1598091383021-15ddea10925d'],
  heritage: ['1548013146-72479768bada', '1549144511-f099e773c147', '1524492412937-b28074a5d7da', '1514890547357-a9ee288728e0'],
  backwater: ['1602216056096-3b40cc0c9944', '1593693397690-362cb9666fc2'],
  overwater: ['1514282401047-d79a71a590e8', '1573843981267-be1999ff37cd'],
  safari: ['1516426122078-c23e76319801'],
  desert: ['1566073771259-6a8506099945', '1512453979798-5ea266f8880c'],
  beach: ['1512343879784-a960bf40e7f2', '1507525428034-b723cf961d3e', '1552465011-b4e21bf6e79a', '1540541338287-41700207dee6'],
  forest: ['1518548419970-58e3b4079ab2', '1593693397690-362cb9666fc2', '1540555700478-4be289fbecef'],
  mountain: ['1626621341517-bbf3d9990a23', '1605649487212-47bdab064df7', '1506744038136-46273834b3fb', '1530122037265-a5f1f91d3b99', '1469854523086-cc02fe5d8800'],
  city: ['1496442226666-8d4d0e62e6e9', '1513635269975-59663e0ac1ad', '1525625293386-3f8f99389edd', '1512453979798-5ea266f8880c'],
  // Food & drink
  dining: ['1517248135467-4c7edcad34c4', '1555396273-367ea4eb4db5', '1414235077428-338989a2e8c0'],
  fine: ['1414235077428-338989a2e8c0', '1550966871-3ed3cdb5ed0c', '1517248135467-4c7edcad34c4'],
  casual: ['1544025162-d76694265947', '1555396273-367ea4eb4db5', '1534422298391-e4f8c172dddb'],
  street: ['1534422298391-e4f8c172dddb', '1544025162-d76694265947', '1555396273-367ea4eb4db5'],
  rooftop: ['1578474846511-04ba529f0b88', '1512453979798-5ea266f8880c'],
  cafe: ['1554118811-1e0d58224f24', '1501339847302-ac426a4a7cbb', '1521017432531-fbd92d768814', '1510812431401-41d2bd2722f3'],
  tea: ['1576092768241-dec231879fc3', '1544787219-7f47ccb76574', '1541544741938-0af808871cc0'],
  bakery: ['1509440159596-0249088772ff', '1501339847302-ac426a4a7cbb'],
  juice: ['1502741224143-90386d7f8c82', '1570077188670-e3a8d69ac5ff'],
} as const;

export type PhotoPool = keyof typeof POOLS;

// Region / landmark photos used as the first gallery image for a place.
const PLACE_PHOTOS: Record<string, string> = {
  himalaya: '1626621341517-bbf3d9990a23',
  ladakh: '1506744038136-46273834b3fb',
  kashmir: '1598091383021-15ddea10925d',
  ganga: '1542314831-c6a4d273a0c7',
  taj: '1524492412937-b28074a5d7da',
  rajasthan: '1548013146-72479768bada',
  thar: '1566073771259-6a8506099945',
  kerala: '1602216056096-3b40cc0c9944',
  tea: '1593693397690-362cb9666fc2',
  goa: '1512343879784-a960bf40e7f2',
  island: '1540541338287-41700207dee6',
  darjeeling: '1541544741938-0af808871cc0',
  alps: '1530122037265-a5f1f91d3b99',
  paris: '1502602898657-3e91760cbb34',
  italy: '1514890547357-a9ee288728e0',
  amalfi: '1533105079780-92b9be482077',
  greece: '1570077188670-e3a8d69ac5ff',
  iceland: '1509316975850-ff9c5deb0cd9',
  uk: '1513635269975-59663e0ac1ad',
  japan: '1493976040374-85c8e12f0c0e',
  tokyo: '1503899036084-c55cdd92da26',
  thailand: '1552465011-b4e21bf6e79a',
  bali: '1537996194471-e657df975ab4',
  dubai: '1512453979798-5ea266f8880c',
  maldives: '1514282401047-d79a71a590e8',
  singapore: '1525625293386-3f8f99389edd',
  turkey: '1541432901042-2d8bd64b4a9b',
  safari: '1516426122078-c23e76319801',
  egypt: '1503177119275-0aa32b3a9368',
  capetown: '1580618672591-eb180b1a973f',
  nyc: '1496442226666-8d4d0e62e6e9',
  peru: '1526392060635-9d6019884377',
  nz: '1507699622108-4be3abd695ad',
  sydney: '1506973035872-a4ec16b8e8d9',
};

export type Place = keyof typeof PLACE_PHOTOS;

const url = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Stable pick so the same entry always shows the same photo.
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

function photos(seed: string, pool: PhotoPool, place?: Place) {
  const list = POOLS[pool];
  const start = hash(seed) % list.length;
  const featured = list[start];
  const gallery: string[] = [featured, list[(start + 1) % list.length]];
  if (place && !gallery.includes(PLACE_PHOTOS[place])) gallery.push(PLACE_PHOTOS[place]);
  return { featuredImage: url(featured, 1200), galleryImages: gallery.map((id) => url(id, 800)) };
}

const slug = (s: string) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/* ------------------------------------------------------------------
   Stays
   ------------------------------------------------------------------ */
type StayType = Hotel['propertyType'];

const STAY_POOL: Record<StayType, PhotoPool> = {
  'Luxury Resort': 'resort',
  'Boutique Hotel': 'room',
  'Private Villa': 'villa',
  'Mountain Chalet': 'chalet',
  'Heritage Palace': 'heritage',
  'Backpacker Hostel': 'hostel',
  'Budget Guest House': 'room',
  'Village Homestay': 'forest',
  'Standard Tourist Lodge': 'room',
  'Beach Resort': 'beach',
  'Eco Resort': 'forest',
  Treehouse: 'forest',
  'Tented Camp': 'safari',
  Houseboat: 'backwater',
  'Overwater Villa': 'overwater',
  'Safari Lodge': 'safari',
  'Ski Lodge': 'chalet',
  'City Hotel': 'city',
  'Ashram & Pilgrim Stay': 'room',
};

// Room line-ups by type; price multipliers apply to the nightly base price.
const ROOMS: Partial<Record<StayType, [string, string, number, string][]>> = {
  'Backpacker Hostel': [
    ['Bed in 8-Bed Mixed Dorm', 'Bunk with privacy curtain, reading light, locker and charging point.', 1, '1 Bunk Bed'],
    ['Bed in 4-Bed Female Dorm', 'Quieter dorm with en-suite shower and personal locker.', 1.25, '1 Bunk Bed'],
    ['Private Double Room', 'Compact private room for two with shared or en-suite bath.', 2.6, '1 Double Bed'],
  ],
  'Ashram & Pilgrim Stay': [
    ['Simple Twin Room', 'Clean, basic room with fan and shared bathrooms; ashram timings apply.', 1, '2 Single Beds'],
    ['Family Room', 'Larger room for families with attached bathroom.', 1.6, '3 Single Beds'],
  ],
  Houseboat: [
    ['Deluxe Bedroom Houseboat', 'Private kettuvallam with air-conditioned bedroom, sun deck and onboard chef.', 1, '1 Queen Bed'],
    ['Premium Upper-Deck Houseboat', 'Glass-walled upper deck lounge and two en-suite bedrooms for families.', 1.7, '2 Queen Beds'],
  ],
  'Tented Camp': [
    ['Luxury Safari Tent', 'Canvas tent on a raised deck with en-suite bathroom and private veranda.', 1, '1 King Bed'],
    ['Family Tent Suite', 'Two connected tents sharing a deck, ideal for families.', 1.8, '1 King + 2 Singles'],
  ],
  'Safari Lodge': [
    ['Savannah View Room', 'Room facing the plains with a private balcony for game viewing.', 1, '1 King Bed'],
    ['Lodge Suite', 'Larger suite with lounge, outdoor shower and plunge pool views.', 1.6, '1 King Bed'],
  ],
  'Overwater Villa': [
    ['Overwater Villa with Slide', 'Villa on stilts with glass floor panels, lagoon slide and sun deck.', 1, '1 King Bed'],
    ['Two-Bedroom Overwater Retreat', 'Private pool, retractable roof over the bed and butler service.', 1.9, '2 King Beds'],
  ],
  Treehouse: [
    ['Canopy Treehouse', 'Wooden treehouse among the rainforest canopy with a private balcony.', 1, '1 Queen Bed'],
    ['Family Tree Villa', 'Two-level tree villa with extra beds and forest views.', 1.5, '1 King + 1 Single'],
  ],
  'Village Homestay': [
    ['Homestay Room', 'Room in the family home with home-cooked meals and local hosts.', 1, '1 Double Bed'],
    ['Family Room', 'Larger room with extra bedding for up to four guests.', 1.5, '1 Double + 2 Singles'],
  ],
};

const TIER_ROOMS: Record<number, [string, string, number, string][]> = {
  1: [
    ['Standard Room', 'Simple, clean room with fan or AC and attached bathroom.', 1, '1 Double Bed'],
    ['Triple Room', 'Extra bed for friends or families travelling on a budget.', 1.35, '3 Single Beds'],
  ],
  2: [
    ['Standard Room', 'Comfortable room with AC, Wi-Fi and hot water.', 1, '1 Double Bed'],
    ['Family Room', 'Larger room with space for four.', 1.5, '1 Double + 2 Singles'],
  ],
  3: [
    ['Superior Room', 'Well-appointed room with work desk, AC and city or garden view.', 1, '1 Queen Bed'],
    ['Deluxe Room', 'Larger room with better views and a seating corner.', 1.3, '1 King Bed'],
    ['Family Suite', 'Two connecting rooms for families.', 1.8, '1 King + 2 Singles'],
  ],
  4: [
    ['Deluxe Room', 'Spacious room with premium bedding, rain shower and view.', 1, '1 King Bed'],
    ['Premier View Room', 'Higher floor or prime view with lounge access.', 1.35, '1 King Bed'],
    ['Junior Suite', 'Separate living area and soaking tub.', 1.9, '1 King Bed'],
  ],
  5: [
    ['Deluxe Room', 'Elegant room with signature bedding and marble bathroom.', 1, '1 King Bed'],
    ['Premier Suite', 'Suite with separate living room and panoramic views.', 1.8, '1 King Bed'],
    ['Signature Suite', 'The property’s finest suite with butler service.', 3, '1 King Bed + Sofa Bed'],
  ],
};

const DEFAULT_AMENITIES: Record<number, string[]> = {
  1: ['Free Wi-Fi', 'Lockers', 'Shared Kitchen', 'Common Lounge', '24/7 Reception'],
  2: ['Free Wi-Fi', 'Hot Water', 'Room Service', 'Travel Desk', 'Parking'],
  3: ['Free Wi-Fi', 'Restaurant', 'Room Service', 'Airport Transfers', 'Laundry', 'Travel Desk'],
  4: ['Free Wi-Fi', 'Restaurant & Bar', 'Spa', 'Fitness Centre', 'Concierge', 'Airport Transfers'],
  5: ['Free Wi-Fi', 'Fine-Dining Restaurants', 'Spa & Wellness', 'Pool', 'Butler Service', 'Airport Limousine'],
};

export interface StayInput {
  name: string;
  destination: string;
  country: string;
  stars: 1 | 2 | 3 | 4 | 5;
  type: StayType;
  price: number; // USD per night
  rating: number;
  reviews: number;
  highlight: string;
  address: string;
  place?: Place;
  amenities?: string[];
  breakfast?: boolean;
  discount?: number; // % off shown as original price
}

export function stay(s: StayInput): Hotel {
  const id = `hx-${slug(s.name)}`;
  const rooms = ROOMS[s.type] ?? TIER_ROOMS[s.stars];
  return {
    id,
    name: s.name,
    destination: s.destination,
    country: s.country,
    starRating: s.stars,
    rating: s.rating,
    reviewsCount: s.reviews,
    pricePerNightUSD: s.price,
    originalPriceUSD: s.discount ? Math.round(s.price / (1 - s.discount / 100)) : undefined,
    ...photos(id, STAY_POOL[s.type], s.place),
    propertyType: s.type,
    amenities: s.amenities ?? DEFAULT_AMENITIES[s.stars],
    roomTypes: rooms.map(([name, description, priceMultiplier, bedType]) => ({
      name,
      description,
      capacity: /Family|Triple|Two-Bedroom|Upper-Deck/.test(name) ? 4 : bedType.includes('Bunk') ? 1 : 2,
      priceMultiplier,
      bedType,
    })),
    address: s.address,
    cancellationPolicy:
      s.stars >= 4 ? 'Free cancellation up to 72 hours before check-in' : 'Free cancellation up to 24 hours before check-in',
    breakfastIncluded: s.breakfast ?? s.stars >= 3,
    highlight: s.highlight,
  };
}

/* ------------------------------------------------------------------
   Restaurants
   ------------------------------------------------------------------ */
type Style = Restaurant['ambience'];

const STYLE_POOL: Record<Style, PhotoPool> = {
  'Rooftop Lounge': 'rooftop',
  'Oceanfront Sunset': 'beach',
  'Michelin Fine Dining': 'fine',
  'Historic Bistro': 'dining',
  'Garden Terrace': 'dining',
  'Riverside Cafe': 'cafe',
  'Mountain Cafe': 'cafe',
  'Beach Shack': 'beach',
  'Heritage Tea Salon': 'tea',
  'Desert Lounge': 'desert',
  'Courtyard Dining': 'dining',
  'Street Food Stall': 'street',
  'Highway Dhaba': 'street',
  'Pure Veg Thali House': 'casual',
  'South Indian Tiffin Room': 'casual',
  'Biryani & Kebab House': 'casual',
  'Kashmiri Wazwan': 'casual',
  'Seafood Shack': 'beach',
  'Night Market': 'street',
  'Noodle & Ramen Bar': 'casual',
  'Family Trattoria': 'dining',
  'Tapas Bar': 'dining',
  'Steakhouse & Grill': 'casual',
  'Vegan Cafe': 'cafe',
  'Food Hall': 'street',
  'Local Home Kitchen': 'casual',
};

const DRESS: Record<Restaurant['priceBracket'], string> = {
  $: 'Casual — come as you are',
  $$: 'Casual',
  $$$: 'Smart Casual',
  $$$$: 'Smart Casual / Elegant',
};

const SLOTS = {
  allDay: ['8:00 AM', '11:30 AM', '1:00 PM', '4:00 PM', '7:00 PM', '9:00 PM'],
  lunchDinner: ['12:30 PM', '1:30 PM', '7:00 PM', '8:00 PM', '9:00 PM'],
  dinner: ['6:30 PM', '7:30 PM', '8:30 PM', '9:30 PM'],
  night: ['6:00 PM', '7:30 PM', '9:00 PM', '10:30 PM'],
};

export interface EateryInput {
  name: string;
  destination: string;
  country: string;
  style: Style;
  cuisine: string[];
  price: Restaurant['priceBracket'];
  cost: number; // USD per person
  rating: number;
  reviews: number;
  dishes: string[];
  hours: string;
  address: string;
  diet?: string[];
  slots?: keyof typeof SLOTS;
  place?: Place;
}

export function eatery(r: EateryInput): Restaurant {
  const id = `rx-${slug(r.name)}`;
  return {
    id,
    name: r.name,
    destination: r.destination,
    country: r.country,
    cuisine: r.cuisine,
    priceBracket: r.price,
    rating: r.rating,
    reviewsCount: r.reviews,
    ...photos(id, STYLE_POOL[r.style], r.place),
    ambience: r.style,
    signatureDishes: r.dishes,
    openingHours: r.hours,
    address: r.address,
    dietaryOptions: r.diet ?? ['Vegetarian Friendly'],
    avgCostPerPersonUSD: r.cost,
    dressCode: DRESS[r.price],
    reservationSlots: SLOTS[r.slots ?? (r.price === '$' ? 'allDay' : 'lunchDinner')],
  };
}

/* ------------------------------------------------------------------
   Cafés & pit stops
   ------------------------------------------------------------------ */
const CAFE_POOL: Record<Refreshment['type'], PhotoPool> = {
  'Artisan Cafe': 'cafe',
  'Scenic Highway Pit Stop': 'mountain',
  'Smoothie & Juice Bar': 'juice',
  'Sunset Drinks Lounge': 'rooftop',
  'Heritage Tea House': 'tea',
  'Curated Travel Pack': 'cafe',
};

export interface CafeInput {
  name: string;
  type: Refreshment['type'];
  destination: string;
  country: string;
  rating: number;
  reviews: number;
  description: string;
  items: string[];
  hours: string;
  address: string;
  tip: string;
  tags: string[];
  price?: Refreshment['priceBracket'];
  bakery?: boolean;
  place?: Place;
}

export function cafe(c: CafeInput): Refreshment {
  const id = `cx-${slug(c.name)}`;
  return {
    id,
    name: c.name,
    type: c.type,
    destination: c.destination,
    country: c.country,
    rating: c.rating,
    reviewsCount: c.reviews,
    ...photos(id, c.bakery ? 'bakery' : CAFE_POOL[c.type], c.place),
    description: c.description,
    signatureItems: c.items,
    openingHours: c.hours,
    address: c.address,
    atmosphere: c.tags[0],
    travelerTip: c.tip,
    priceBracket: c.price ?? '$',
    tags: c.tags,
  };
}

/* ------------------------------------------------------------------
   Tours
   ------------------------------------------------------------------ */
export interface TourInput {
  title: string;
  tagline: string;
  destination: string;
  country: string;
  region: TourPackage['region'];
  theme: TourPackage['theme'];
  difficulty?: TourPackage['difficulty'];
  price: number;
  discount?: number;
  rating: number;
  reviews: number;
  badges?: string[];
  overview: string;
  inclusions: string[];
  /** [title, description, overnight stay] per day; the last day is departure. */
  days: [string, string, string][];
  pool: PhotoPool;
  place?: Place;
  group?: string;
}

const START_DATES = ['2026-12-18', '2027-01-15', '2027-02-12', '2027-03-19', '2027-04-16'];

export function tour(t: TourInput): TourPackage {
  const id = `tx-${slug(t.title)}`;
  const last = t.days.length;
  return {
    id,
    title: t.title,
    tagline: t.tagline,
    destination: t.destination,
    country: t.country,
    region: t.region,
    durationDays: last,
    durationNights: last - 1,
    groupSize: t.group ?? '2 - 12 Travelers',
    difficulty: t.difficulty ?? 'Easy',
    priceUSD: t.price,
    originalPriceUSD: t.discount ? Math.round(t.price / (1 - t.discount / 100)) : undefined,
    rating: t.rating,
    reviewsCount: t.reviews,
    ...photos(id, t.pool, t.place),
    badges: t.badges ?? [],
    theme: t.theme,
    overview: t.overview,
    inclusions: t.inclusions,
    exclusions: ['International / domestic flights to the start city', 'Personal expenses & tips', 'Travel insurance'],
    itinerary: t.days.map(([title, description, stayName], i) => ({
      day: i + 1,
      title,
      description,
      meals: i === 0 ? 'Welcome Dinner' : i === last - 1 ? 'Breakfast' : 'Breakfast & Dinner',
      stay: i === last - 1 ? 'Departure' : stayName,
    })),
    startDates: START_DATES,
  };
}
