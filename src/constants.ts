import { SiteConfig, Amenity, ConnectivityPoint, FloorPlan } from './types';

export const SITE_CONFIG: SiteConfig = {
  phoneDisplay: "+91 90193 31002",
  phoneLink: "tel:+919019331002",
  whatsappLink: "https://wa.me/919019331002",
  mapLink: "https://maps.google.com/?q=GRC+Saffron+Skies", // Updated to generic map link for demo
  brochureFile: "#", // Placeholder for demo
  costSheetFile: "#", // Placeholder for demo
  images: {
    hero: "https://storage.googleapis.com/a1aa/image/eH6H17x077-wT3V96hXFp4xH9f8gK7jL_9nC8pQ6r2M.jpg",
    about: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=1000&auto=format&fit=crop",
    mapPlaceholder: "https://storage.googleapis.com/a1aa/image/5xL9v6q7J8n2H1r4mK3o0pQ5sT9uV8w2yZ4aB6c7dEeF.jpg",
    floor3BHK: "https://images.unsplash.com/photo-1596297371192-d6210f924df3?q=80&w=1000&auto=format&fit=crop",
    floor4BHK: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=800&h=600&fit=crop",
    ]
  }
};

export const AMENITIES: Amenity[] = [
  { title: "Infinity Pool", icon: "Waves" },
  { title: "Sky Lounge", icon: "Cloud" },
  { title: "Zen Garden", icon: "Flower2" },
  { title: "Fitness Studio", icon: "Dumbbell" },
  { title: "Mini Theatre", icon: "Film" },
  { title: "Co-working Space", icon: "Laptop" }
];

export const CONNECTIVITY_POINTS: ConnectivityPoint[] = [
  { time: "05 Mins", place: "Art of Living Ashram", icon: "Sun", desc: "Spiritual Hub" },
  { time: "10 Mins", place: "Silk Institute Metro Station", icon: "Train", desc: "9km Distance", special: "9km, 10 mins" },
  { time: "12 Mins", place: "NICE Road Junction", icon: "Milestone", desc: "Easy Access" },
  { time: "20 Mins", place: "Forum South Mall", icon: "ShoppingBag", desc: "Lifestyle" }
];

export const FLOOR_PLANS: FloorPlan[] = [
  { 
    type: '3BHK', 
    label: '3 BHK Villament', 
    price: '₹2.27 Cr*', 
    desc: 'Spacious living with double-height decks', 
    image: SITE_CONFIG.images.floor3BHK 
  },
  { 
    type: '4BHK', 
    label: '4 BHK Row Villa', 
    price: '₹2.88 Cr*', 
    desc: 'Ultimate luxury with private garden', 
    image: SITE_CONFIG.images.floor4BHK 
  }
];

export const HIGHLIGHTS = [
  "82% Open Space for breathless views",
  "Vaastu Compliant 3 & 4 BHK Layouts",
  "No Common Walls for Absolute Privacy",
  "Sky Deck Balconies in every unit"
];
