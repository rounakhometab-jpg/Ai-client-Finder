import { Business, WebsiteStatusFilter, SearchQueryParams } from './types';

// Abstract Service Layer for business discovery & lead identification.
// The search data provider is abstracted behind this backend module.

// Database of realistic business templates to generate realistic local directories
const PRESET_CATEGORIES: Record<string, string[]> = {
  restaurant: [
    'Royal Family Restaurant', 'Swad Sagar Foods', 'Grand Horizon Fine Dine',
    'Tandoori Nights & Cafe', 'Spice Route Kitchen', 'The Saffron Lounge',
    'Urban Bistro & Grill', 'Zaika Biryani Express', 'The Hungry Fork', 'Golden Crust Eatery'
  ],
  salon: [
    'Glamour Touch Studio', 'Velvet Unisex Salon', 'Crown Beauty & Spa',
    'Style Lounge Unisex', 'Mirror Image Unisex Salon', 'Scissors & Blade Barber Shop',
    'Aura Wellness & Spa', 'Elegance Hair Studio'
  ],
  gym: [
    'Iron Paradise Fitness', 'Pulse360 Gym & Health', 'Titanium Fitness Club',
    'Alpha Muscle Gym', 'Flexzone Fitness Arena', 'Crossfit Warriors Studio'
  ],
  hotel: [
    'Grand Royale Hotel & Suites', 'Crystal Inn Residency', 'City Center Hotel',
    'Comfort Stays Executive', 'The Imperial Plaza', 'Regal Heritage Hotel'
  ],
  clinic: [
    'CareFirst Dental Clinic', 'Apex Healthcare & Diagnostic', 'Sanjivani Multispecialty Clinic',
    'Wellness Eye & Vision Center', 'LifeLine Care Clinic', 'Healing Hands Physiotherapy'
  ],
  bakery: [
    'The Cake Cottage', 'Sweet Oven Bakes & Desserts', 'Bread & Butter Confectionery',
    'Delight Pastry & Bakery', 'Sugar Craft Studio'
  ],
  coaching: [
    'Apex Academy for Learning', 'Pinnacle Classes', 'Target Tuitions',
    'Bright Minds Study Circle', 'Vision Competitive Institute'
  ],
  general: [
    'Premier Auto Services', 'Elite Clothing Boutique', 'Modern Electronics Mart',
    'Urban Decor & Furniture', 'Speedy Logistics & Packers', 'Horizon Real Estate Solutions'
  ]
};

// Seed-based deterministic string hash generator
function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export async function searchBusinesses(params: SearchQueryParams): Promise<{
  businesses: Business[];
  total: number;
  potentialLeadsCount: number;
}> {
  const { query, location, rating = 'any', websiteStatus = 'all', limit = 20 } = params;

  const queryClean = (query || 'Businesses').trim();
  const locationClean = (location || 'Local Area').trim();

  // Pick matching category or general
  const matchedKey = Object.keys(PRESET_CATEGORIES).find(k => 
    queryClean.toLowerCase().includes(k)
  ) || 'general';

  const baseNames = PRESET_CATEGORIES[matchedKey] || PRESET_CATEGORIES.general;

  // Generate 12-24 businesses based on hash of location + query
  const seed = simpleHash(`${locationClean.toLowerCase()}_${queryClean.toLowerCase()}`);
  const count = 12 + (seed % 10);

  const generatedList: Business[] = [];

  for (let i = 0; i < count; i++) {
    const itemSeed = simpleHash(`${seed}_${i}`);
    const nameIndex = i % baseNames.length;
    const rawName = baseNames[nameIndex];
    const suffixNumber = Math.floor(i / baseNames.length);
    const name = suffixNumber > 0 ? `${rawName} (${locationClean})` : rawName;

    // Rating between 3.5 and 4.9
    const rawRating = 3.5 + ((itemSeed % 15) / 10);
    const ratingNum = Math.round(rawRating * 10) / 10;
    const reviewsCount = 18 + (itemSeed % 480);

    // Phone number generation (+91 XXXXX XXXXX)
    const phoneNum = `+91 ${90000 + (itemSeed % 90000)} ${10000 + ((itemSeed * 7) % 90000)}`;

    // Approximately 55-65% of businesses in local directory data will NOT have a detected website!
    const hasWebsite = (itemSeed % 10) >= 6; // 60% false = website not detected!
    const websiteUrl = hasWebsite ? `https://www.${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com` : null;

    // Coordinates generation (approximate for location mapping)
    // Default base coordinates centered around India / city
    const baseLat = 26.1209 + ((itemSeed % 100) - 50) * 0.005;
    const baseLng = 85.3647 + (((itemSeed * 3) % 100) - 50) * 0.005;

    const categoryFormatted = queryClean.charAt(0).toUpperCase() + queryClean.slice(1);

    const businessItem: Business = {
      id: `biz_${seed}_${i}`,
      name: name,
      category: categoryFormatted,
      rating: ratingNum,
      reviewsCount,
      address: `${10 + (itemSeed % 89)}, Main Road, Near Central Plaza, ${locationClean}`,
      city: locationClean.split(',')[0].trim(),
      state: locationClean.split(',')[1]?.trim() || 'India',
      phone: phoneNum,
      website: websiteUrl,
      hasWebsiteDetected: hasWebsite,
      websiteStatusText: hasWebsite ? 'Website Listed' : 'Website not detected in available listing data',
      latitude: Number(baseLat.toFixed(5)),
      longitude: Number(baseLng.toFixed(5)),
      image: `https://picsum.photos/seed/${seed + i}/400/250`,
      potentialClient: !hasWebsite,
      isVerified: (itemSeed % 2) === 0,
    };

    generatedList.push(businessItem);
  }

  // Filter by rating
  let filtered = generatedList;
  if (rating !== 'any') {
    const minRating = parseFloat(rating.replace('+', ''));
    if (!isNaN(minRating)) {
      filtered = filtered.filter(b => b.rating >= minRating);
    }
  }

  // Filter by website status
  if (websiteStatus === 'not_detected') {
    filtered = filtered.filter(b => !b.hasWebsiteDetected);
  } else if (websiteStatus === 'listed') {
    filtered = filtered.filter(b => b.hasWebsiteDetected);
  }

  const potentialLeadsCount = filtered.filter(b => !b.hasWebsiteDetected).length;

  return {
    businesses: filtered.slice(0, limit),
    total: filtered.length,
    potentialLeadsCount,
  };
}
