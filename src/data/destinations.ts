/**
 * Single source of truth for the destinations offered in the hero search.
 * `keywords` are matched as whole words against an item's "destination, country"
 * text, so picking "Nainital" no longer pulls in hotels on Udaipur's Lake Pichola
 * just because both mention a lake.
 */
export interface DestinationOption {
  label: string;
  keywords: string[];
}

export interface DestinationGroup {
  group: string;
  items: DestinationOption[];
}

export const DESTINATION_GROUPS: DestinationGroup[] = [
  {
    group: 'India — Himalayas & North',
    items: [
      { label: 'Kullu Manali & Solang Valley, Himachal Pradesh', keywords: ['manali', 'kullu', 'solang'] },
      { label: 'Shimla & Kufri Pines, Himachal Pradesh', keywords: ['shimla', 'kufri', 'chail'] },
      { label: 'Dharamshala & McLeodganj, Himachal Pradesh', keywords: ['dharamshala', 'mcleodganj', 'triund'] },
      { label: 'Spiti Valley & Chandratal Lake, Himachal Pradesh', keywords: ['spiti', 'kaza', 'chandratal'] },
      { label: 'Kasol & Parvati Valley, Himachal Pradesh', keywords: ['kasol', 'parvati', 'tosh', 'manikaran'] },
      { label: 'Kashmir Paradise, Gulmarg & Pahalgam', keywords: ['kashmir', 'srinagar', 'gulmarg', 'pahalgam', 'sonamarg'] },
      { label: 'Leh Ladakh & Pangong Tso Odyssey', keywords: ['leh', 'ladakh', 'nubra', 'pangong'] },
      { label: 'Rishikesh & Haridwar Ganga Aarti, Uttarakhand', keywords: ['rishikesh', 'haridwar'] },
      { label: 'Mussoorie & Landour Queen of the Hills, Uttarakhand', keywords: ['mussoorie', 'landour'] },
      { label: 'Nainital & Kumaon Lake District, Uttarakhand', keywords: ['nainital', 'kumaon', 'bhimtal', 'mukteshwar'] },
      { label: 'Jim Corbett Tiger Reserve, Uttarakhand', keywords: ['corbett', 'ramnagar'] },
      { label: 'Amritsar Golden Temple & Wagah Border, Punjab', keywords: ['amritsar'] },
      { label: 'Delhi — Old Delhi Bazaars & Lutyens Capital', keywords: ['delhi'] },
    ],
  },
  {
    group: 'India — Rajasthan, Gujarat & Heritage',
    items: [
      { label: 'Agra Taj Mahal & Golden Triangle', keywords: ['agra'] },
      { label: 'Rajasthan Forts, Udaipur & Jaipur Palaces', keywords: ['jaipur', 'udaipur', 'pushkar', 'kumbhalgarh'] },
      { label: 'Jaisalmer Thar Desert Dunes & Jodhpur Blue City', keywords: ['jaisalmer', 'jodhpur', 'thar'] },
      { label: 'Ranthambore Tiger Safari, Rajasthan', keywords: ['ranthambore', 'sawai madhopur'] },
      { label: 'Varanasi Ancient Ghats & Sacred Ganga', keywords: ['varanasi', 'sarnath'] },
      { label: 'Rann of Kutch White Desert, Gujarat', keywords: ['kutch', 'bhuj', 'dhordo'] },
    ],
  },
  {
    group: 'India — South, West & Islands',
    items: [
      { label: 'Kerala Backwaters, Munnar & Alleppey', keywords: ['alleppey', 'alappuzha', 'kumarakom', 'munnar', 'kochi', 'cochin', 'kollam', 'thekkady', 'varkala'] },
      { label: 'Wayanad Rainforests & Treehouses, Kerala', keywords: ['wayanad', 'vythiri'] },
      { label: 'Coorg Coffee Estates, Karnataka', keywords: ['coorg', 'kodagu', 'madikeri'] },
      { label: 'Hampi Ruins & Boulder Hills, Karnataka', keywords: ['hampi', 'hospet'] },
      { label: 'Gokarna Om Beach, Karnataka', keywords: ['gokarna'] },
      { label: 'Goa Coastal Beaches & Portuguese Heritage', keywords: ['goa'] },
      { label: 'Mumbai Gateway & Marine Drive, Maharashtra', keywords: ['mumbai', 'colaba', 'bandra'] },
      { label: 'Ooty & Nilgiri Hills, Tamil Nadu', keywords: ['ooty', 'coonoor', 'nilgiri'] },
      { label: 'Kodaikanal Princess of Hill Stations, Tamil Nadu', keywords: ['kodaikanal'] },
      { label: 'Puducherry French Quarter & Auroville', keywords: ['puducherry', 'pondicherry', 'auroville'] },
      { label: 'Andaman & Nicobar Islands Tropical Atolls', keywords: ['andaman', 'havelock', 'port blair', 'swaraj dweep'] },
    ],
  },
  {
    group: 'India — East & North-East',
    items: [
      { label: 'Darjeeling Himalayan Sunrise & Gangtok Monasteries', keywords: ['darjeeling', 'gangtok', 'sikkim', 'pelling'] },
      { label: 'Shillong & Cherrapunji Living Root Bridges', keywords: ['shillong', 'cherrapunji', 'sohra', 'meghalaya', 'mawlynnong'] },
      { label: 'Kolkata City of Joy, West Bengal', keywords: ['kolkata'] },
    ],
  },
  {
    group: 'Europe & Mediterranean',
    items: [
      { label: 'Swiss Alps, Interlaken & Jungfrau, Switzerland', keywords: ['interlaken', 'jungfrau', 'grindelwald', 'wengen', 'lauterbrunnen', 'andermatt'] },
      { label: 'Zermatt & Matterhorn, Switzerland', keywords: ['zermatt', 'matterhorn', 'gornergrat'] },
      { label: 'Paris & French Riviera, France', keywords: ['paris', 'nice', 'riviera', 'cannes'] },
      { label: 'Rome & Colosseum, Italy', keywords: ['rome'] },
      { label: 'Florence & Tuscan Hills, Italy', keywords: ['florence', 'tuscany', 'chianti'] },
      { label: 'Venice & Venetian Canals, Italy', keywords: ['venice'] },
      { label: 'Amalfi Coast & Positano, Italy', keywords: ['amalfi', 'positano', 'capri', 'ravello'] },
      { label: 'Lake Como & Bellagio, Italy', keywords: ['como', 'bellagio'] },
      { label: 'Santorini & Cycladic Caldera, Greece', keywords: ['santorini', 'oia', 'fira', 'imerovigli', 'mykonos'] },
      { label: 'Reykjavík & Blue Lagoon, Iceland', keywords: ['reykjavík', 'reykjavik', 'iceland', 'grindavík', 'reykjanes'] },
      { label: 'London, Stonehenge & Bath, UK', keywords: ['london', 'bath', 'stonehenge'] },
      { label: 'Edinburgh Castle & Scottish Highlands, Scotland', keywords: ['edinburgh', 'scotland', 'highlands'] },
      { label: 'Barcelona Sagrada Familia & Madrid, Spain', keywords: ['barcelona', 'madrid', 'spain'] },
      { label: 'Lisbon, Sintra & Porto, Portugal', keywords: ['lisbon', 'porto', 'sintra', 'portugal'] },
      { label: 'Amsterdam Canals & Windmills, Netherlands', keywords: ['amsterdam', 'netherlands'] },
      { label: 'Prague Charles Bridge & Historic Castle, Czechia', keywords: ['prague', 'czechia'] },
    ],
  },
  {
    group: 'Asia & Middle East',
    items: [
      { label: 'Tokyo & Mount Fuji, Japan', keywords: ['tokyo', 'fuji', 'hakone'] },
      { label: 'Kyoto Arashiyama & Osaka, Japan', keywords: ['kyoto', 'osaka', 'arashiyama', 'gion'] },
      { label: 'Phuket & Krabi Islands, Thailand', keywords: ['phuket', 'krabi'] },
      { label: 'Bangkok Grand Palaces, Thailand', keywords: ['bangkok'] },
      { label: 'Ubud & Bali Tropical Sanctuary, Indonesia', keywords: ['bali', 'ubud', 'seminyak', 'uluwatu'] },
      { label: 'Dubai Palm Jumeirah & Desert Dunes, UAE', keywords: ['dubai'] },
      { label: 'Abu Dhabi & Sheikh Zayed Grand Mosque, UAE', keywords: ['abu dhabi'] },
      { label: 'Doha Souq Waqif & Museum of Islamic Art, Qatar', keywords: ['doha', 'qatar'] },
      { label: 'Maldives Private Island Atolls', keywords: ['maldives', 'atoll', 'malé'] },
      { label: 'Singapore Marina Bay & Sentosa Island', keywords: ['singapore', 'sentosa'] },
      { label: 'Cappadocia Hot Air Balloons & Istanbul, Turkey', keywords: ['cappadocia', 'istanbul', 'turkey', 'uchisar', 'göreme'] },
      { label: 'Hanoi & Ha Long Bay Emerald Waters, Vietnam', keywords: ['hanoi', 'ha long', 'hoi an', 'vietnam'] },
      { label: 'Seoul Gangnam & Historic Palaces, South Korea', keywords: ['seoul', 'busan', 'south korea'] },
      { label: 'Sri Lanka Tea Country & Southern Beaches', keywords: ['sri lanka'] },
      { label: 'Kathmandu & Pokhara Himalaya, Nepal', keywords: ['nepal', 'kathmandu', 'pokhara'] },
      { label: 'Bhutan Paro Taktsang & Thimphu', keywords: ['bhutan', 'paro', 'thimphu', 'punakha'] },
    ],
  },
  {
    group: 'Africa, Americas & Oceania',
    items: [
      { label: 'Serengeti National Park Big 5 Safari, Tanzania', keywords: ['serengeti', 'tanzania', 'zanzibar', 'ngorongoro'] },
      { label: 'Masai Mara Great Migration, Kenya', keywords: ['masai mara', 'maasai mara', 'kenya', 'nairobi'] },
      { label: 'Cape Town & Garden Route, South Africa', keywords: ['cape town', 'garden route', 'kruger', 'south africa'] },
      { label: 'Cairo & Pyramids of Giza, Egypt', keywords: ['cairo', 'giza', 'luxor', 'aswan', 'egypt'] },
      { label: 'Marrakech Medina & Sahara Dunes, Morocco', keywords: ['marrakech', 'morocco', 'sahara'] },
      { label: 'Mauritius Lagoons & Le Morne', keywords: ['mauritius'] },
      { label: 'New York City & Manhattan, USA', keywords: ['new york', 'manhattan', 'brooklyn'] },
      { label: 'California & Los Angeles Pacific Coast, USA', keywords: ['los angeles', 'california', 'malibu', 'santa monica', 'big sur'] },
      { label: 'Machu Picchu & Cusco Incan Trail, Peru', keywords: ['cusco', 'machu picchu', 'sacred valley', 'urubamba', 'peru'] },
      { label: 'Rio de Janeiro & Copacabana, Brazil', keywords: ['rio de janeiro', 'copacabana', 'ipanema', 'brazil'] },
      { label: 'Queenstown & Milford Sound, New Zealand', keywords: ['queenstown', 'milford', 'glenorchy', 'new zealand'] },
      { label: 'Sydney Harbour & Great Barrier Reef, Australia', keywords: ['sydney', 'cairns', 'port douglas', 'great barrier', 'australia'] },
    ],
  },
  {
    // Multi-city routes: match the route's own tour plus every city it passes through.
    group: '1-Month Grand Expeditions',
    items: [
      { label: 'Incredible India 30-Day Grand Odyssey', keywords: ['manali, agra, rajasthan, goa & kerala', 'manali', 'agra', 'jaipur', 'udaipur', 'goa', 'kochi', 'alleppey', 'munnar'] },
      { label: 'Grand European 28-Day Splendor', keywords: ['paris, swiss alps, venice, rome & santorini', 'paris', 'interlaken', 'venice', 'rome', 'santorini'] },
      { label: 'Pan-Asian 30-Day Silk & Island Journey', keywords: ['tokyo, kyoto, bangkok, bali & singapore', 'tokyo', 'kyoto', 'bangkok', 'bali', 'ubud', 'singapore'] },
    ],
  },
];

export const ALL_DESTINATIONS: DestinationOption[] = DESTINATION_GROUPS.flatMap((g) => g.items);

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Whole-word match that also treats accented letters as word characters.
const keywordRegex = (keyword: string) =>
  new RegExp(`(^|[^\\p{L}])${escapeRegExp(keyword.toLowerCase())}($|[^\\p{L}])`, 'u');

const keywordCache = new Map<string, RegExp[]>();

/**
 * True when an item located at `destination, country` belongs to the destination
 * selected in the hero search. Unknown or empty filters match everything.
 */
export function matchesDestinationFilter(filter: string, destination: string, country: string): boolean {
  if (!filter || filter === 'All' || filter === 'All Destinations') return true;
  const option = ALL_DESTINATIONS.find((d) => d.label === filter);
  if (!option) return true;

  let regexes = keywordCache.get(option.label);
  if (!regexes) {
    regexes = option.keywords.map(keywordRegex);
    keywordCache.set(option.label, regexes);
  }
  const text = `${destination}, ${country}`.toLowerCase();
  return regexes.some((re) => re.test(text));
}
