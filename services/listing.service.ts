import { Listing, CategoryCount, LocationCount, ListingCategory } from '@/types/listing.types';
import { listingApi } from '@/services/listing/listing.api';

export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Fully furnished 2BHK flat for rent in Wakad',
    category: 'rooms',
    location: 'Wakad, Pune',
    price: '₹16,000',
    pricePeriod: 'month',
    negotiable: true,
    userName: 'Rahul Patil',
    userAvatar: '/images/avatar_rahul.png',
    imageUrl: '/images/room_interior.png',
    verified: true,
    timestamp: '10:30 AM',
    details: ['2BHK', '2nd Floor'],
    amenities: ['Fully Furnished', 'WiFi', 'Parking'],
    tags: ['Any Gender', '2 Sharing', 'Available from 1 Aug'],
    timePosted: '10:30 AM',
  },
  {
    id: '2',
    title: 'Looking for roommate in Hinjawadi',
    category: 'roommates',
    location: 'Hinjawadi Phase 2',
    price: '₹7,500',
    pricePeriod: 'month',
    negotiable: false,
    userName: 'Amit Verma',
    userAvatar: '/images/avatar_amit.svg',
    imageUrl: '/images/roommate_bedroom.png',
    verified: true,
    timestamp: '9:15 AM',
    details: ['1 Room Available in 2BHK'],
    amenities: ['Working Professional', 'Non-smoker'],
    tags: ['Male Only', '1 Sharing', 'Available Now'],
    timePosted: '9:15 AM',
    checkmarks: true,
  },
  {
    id: '3',
    title: 'Spicy Bites - Best Street Food in Baner!',
    category: 'food',
    location: 'Baner, Pune',
    price: '₹30',
    pricePeriod: 'Starting from',
    negotiable: false,
    userName: 'Spicy Bites',
    userAvatar: '/images/avatar_spicy.svg',
    imageUrl: '/images/street_food.png',
    verified: true,
    timestamp: 'Yesterday, 8:45 PM',
    details: ['Burgers • Momos • Maggi • More'],
    amenities: ['6:00 PM - 11:00 PM'],
    tags: ['Street Food', 'Budget Friendly', 'Must Try'],
    timePosted: 'Yesterday, 8:45 PM',
  },
  {
    id: '4',
    title: 'Quiet Study Room Available in Aundh',
    category: 'study',
    location: 'Aundh, Pune',
    price: '₹3,000',
    pricePeriod: 'month',
    negotiable: false,
    userName: 'Priya Sharma',
    userAvatar: '/images/avatar_priya.svg',
    imageUrl: '/images/study_cabin.png',
    verified: true,
    timestamp: 'Yesterday, 6:20 PM',
    details: ['Quiet • WiFi • AC'],
    amenities: ['24x7 Access'],
    tags: ['Students Only', 'Quiet Zone', 'WiFi'],
    timePosted: 'Yesterday, 6:20 PM',
  },
  {
    id: '5',
    title: 'Healthy Mess Near FC Road',
    category: 'mess',
    location: 'FC Road, Pune',
    price: '₹3,500',
    pricePeriod: 'month',
    negotiable: false,
    userName: 'Healthy Mess',
    userAvatar: '/images/avatar_healthy.svg',
    imageUrl: '/images/mess_thali.png',
    verified: true,
    timestamp: 'Yesterday, 1:10 PM',
    details: ['Breakfast • Lunch • Dinner'],
    amenities: ['Pure Veg • Hygienic • Home-like Food'],
    tags: ['Pure Veg', 'Monthly Mess', 'Hygienic'],
    timePosted: 'Yesterday, 1:10 PM',
  },
];

export const mockCategories: CategoryCount[] = [
  { name: 'Rooms', id: 'rooms', count: 128, iconName: 'Bed' },
  { name: 'Roommates', id: 'roommates', count: 86, iconName: 'Users' },
  { name: 'Vacancies', id: 'study', count: 54, iconName: 'Key' },
  { name: 'Food Stalls', id: 'food', count: 32, iconName: 'UtensilsCrossed' },
  { name: 'Mess', id: 'mess', count: 18, iconName: 'Soup' },
  { name: 'Study Rooms', id: 'study', count: 24, iconName: 'BookOpen' },
];

export const mockLocations: LocationCount[] = [
  { name: 'Hinjawadi', count: 124 },
  { name: 'Baner', count: 98 },
  { name: 'Wakad', count: 86 },
  { name: 'Aundh', count: 74 },
  { name: 'FC Road', count: 62 },
];

const normalizeCategory = (value?: string | null): ListingCategory => {
  switch (value?.toLowerCase()) {
    case 'room':
    case 'rooms':
      return 'rooms';
    case 'roommate':
    case 'roommates':
    case 'flatmate':
    case 'flatmates':
      return 'roommates';
    case 'food':
    case 'foodstall':
    case 'food-stall':
      return 'food';
    case 'mess':
    case 'meal':
    case 'meals':
      return 'mess';
    case 'study':
    case 'studyroom':
    case 'study-room':
    case 'vacancy':
    case 'vacancies':
      return 'study';
    default:
      return 'rooms';
  }
};

const normalizeStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
  }

  if (typeof value === 'string' && value.trim()) {
    return value.split(',').map((item) => item.trim()).filter(Boolean);
  }

  return [];
};

const extractPayloadArray = (payload: unknown): Record<string, unknown>[] => {
  if (Array.isArray(payload)) {
    return payload as Record<string, unknown>[];
  }

  if (!payload || typeof payload !== 'object') {
    return [];
  }

  const data = payload as Record<string, unknown>;
  const keys = ['content', 'data', 'listings', 'items', 'result', 'records'];

  for (const key of keys) {
    const value = data[key];
    if (Array.isArray(value)) {
      return value as Record<string, unknown>[];
    }
  }

  return [];
};

const toDisplayPrice = (value: unknown): string => {
  if (typeof value === 'number') {
    return `₹${value.toLocaleString('en-IN')}`;
  }

  if (typeof value === 'string' && value.trim()) {
    return value;
  }

  return 'Contact';
};

const buildListingFromPayload = (payload: Record<string, unknown>): Listing => {
  const title = String(payload.title ?? payload.name ?? payload.description ?? 'Untitled listing');
  const category = normalizeCategory(String(payload.category ?? payload.type ?? payload.listingType ?? 'rooms'));
  const city = String(payload.city ?? payload.location ?? payload.area ?? 'Pune');
  const address = String(payload.address ?? '');
  const location = [city, address].filter(Boolean).join(', ');
  const priceValue = payload.price ?? payload.rent ?? payload.monthlyRent ?? payload.amount ?? payload.pricePerMonth;
  const pricePeriod = String(payload.pricePeriod ?? payload.period ?? payload.rentType ?? payload.priceType ?? 'month');
  const details = normalizeStringArray(payload.details ?? payload.specs ?? payload.highlights);
  const amenities = normalizeStringArray(payload.amenities ?? payload.features ?? payload.facilities);
  const tags = normalizeStringArray(payload.tags ?? payload.badges ?? payload.labels);
  const userName = String(payload.userName ?? payload.ownerName ?? payload.postedBy ?? payload.contactName ?? 'Owner');
  const timePosted = String(payload.timePosted ?? payload.createdAt ?? payload.timestamp ?? payload.postedAt ?? 'Just now');

  const imageValue = payload.imageUrl ?? payload.image ?? payload.thumbnail ?? payload.avatar;
  const imageUrl = typeof imageValue === 'string' && imageValue.trim()
    ? imageValue
    : Array.isArray(payload.images) && typeof payload.images[0] === 'string' && payload.images[0].trim()
      ? payload.images[0]
      : '/images/room_interior.png';

  const roomType = typeof payload.roomType === 'string' && payload.roomType.trim() ? payload.roomType : '';
  const availableFor = typeof payload.availableFor === 'string' && payload.availableFor.trim() ? payload.availableFor : '';
  const status = typeof payload.status === 'string' && payload.status.trim() ? payload.status : '';

  const finalDetails = details.length > 0
    ? details
    : [roomType, availableFor].filter(Boolean);
  const finalAmenities = amenities.length > 0
    ? amenities
    : [status].filter(Boolean);
  const finalTags = tags.length > 0
    ? tags
    : [roomType, availableFor, status].filter(Boolean);

  return {
    id: String(payload.id ?? `${category}-${title}`),
    title,
    category,
    location: location || 'Pune',
    price: toDisplayPrice(priceValue),
    pricePeriod,
    negotiable: Boolean(payload.negotiable ?? payload.isNegotiable),
    userName,
    userAvatar: typeof payload.userAvatar === 'string' && payload.userAvatar.trim()
      ? payload.userAvatar
      : '/images/avatar_default.svg',
    imageUrl,
    verified: Boolean(payload.verified ?? payload.isVerified ?? status === 'Active'),
    timestamp: timePosted,
    details: finalDetails.length > 0 ? finalDetails : ['Available now'],
    amenities: finalAmenities.length > 0 ? finalAmenities : ['Contact owner'],
    tags: finalTags.length > 0 ? finalTags : ['Verified listing'],
    timePosted,
    checkmarks: Boolean(payload.checkmarks ?? payload.isVerified ?? status === 'Active'),
  };
};

const filterMockListings = (listings: Listing[], category?: string, query?: string): Listing[] => {
  let filtered = [...listings];

  if (category && category !== 'all') {
    filtered = filtered.filter((listing) => listing.category === category);
  }

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (listing) =>
        listing.title.toLowerCase().includes(q) ||
        listing.location.toLowerCase().includes(q) ||
        listing.userName.toLowerCase().includes(q),
    );
  }

  return filtered;
};

export const getListings = async (
  category?: string,
  query?: string,
  location?: string,
  time?: string,
): Promise<Listing[]> => {
  try {
    const normalizedCategory: ListingCategory | 'all' = category && category !== 'all'
      ? (category as ListingCategory)
      : 'all';
    const response = await listingApi.getListings(normalizedCategory, query ?? '', location ?? 'Pune', time ?? 'Any Time');
    const payload = extractPayloadArray(response.data);

    if (payload.length > 0) {
      return payload.map((item) => buildListingFromPayload(item));
    }
  } catch (error) {
    console.warn('[listing-service] /listings request failed, trying room endpoint.', error);
  }

  try {
    const roomResponse = await listingApi.getRooms({
      city: location ?? 'Pune',
    });
    const payload = extractPayloadArray(roomResponse.data);

    if (payload.length > 0) {
      return payload.map((item) => buildListingFromPayload(item));
    }
  } catch (error) {
    console.warn('[listing-service] Backend room request failed, using fallback data.', error);
  }

  return filterMockListings(mockListings, category, query);
};
