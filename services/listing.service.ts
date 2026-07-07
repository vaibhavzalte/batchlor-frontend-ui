import { Listing, CategoryCount, LocationCount } from '@/types/listing.types';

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
  { name: 'Vacancies', id: 'study', count: 54, iconName: 'Key' }, // mapped study for demo count matching Vacancies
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

export const getListings = async (category?: string, query?: string): Promise<Listing[]> => {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  let listings = [...mockListings];
  
  if (category && category !== 'all') {
    listings = listings.filter((l) => l.category === category);
  }
  
  if (query) {
    const q = query.toLowerCase();
    listings = listings.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.userName.toLowerCase().includes(q)
    );
  }
  
  return listings;
};
