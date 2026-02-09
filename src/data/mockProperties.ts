export interface Property {
  id: string;
  title: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  pricePerNight: number;
  totalPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  host: {
    name: string;
    isSuperhost: boolean;
    avatar: string;
  };
  amenities: string[];
  propertyType: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  isWishlisted: boolean;
}

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "Luxury Beachfront Villa with Ocean Views",
    location: "Malibu, California",
    coordinates: { lat: 34.0259, lng: -118.7798 },
    pricePerNight: 450,
    totalPrice: 2700,
    rating: 4.95,
    reviewCount: 128,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    ],
    host: {
      name: "Sarah Chen",
      isSuperhost: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    },
    amenities: ["WiFi", "Pool", "Kitchen", "Beach Access", "Parking"],
    propertyType: "Villa",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    isWishlisted: false,
  },
  {
    id: "2",
    title: "Modern Downtown Loft with City Views",
    location: "Los Angeles, California",
    coordinates: { lat: 34.0522, lng: -118.2437 },
    pricePerNight: 280,
    totalPrice: 1680,
    rating: 4.87,
    reviewCount: 94,
    images: [
      "https://images.unsplash.com/photo-1502672260066-6bc35f0a1796?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    ],
    host: {
      name: "Michael Torres",
      isSuperhost: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    },
    amenities: ["WiFi", "Gym", "Kitchen", "Workspace", "Parking"],
    propertyType: "Loft",
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    isWishlisted: false,
  },
  {
    id: "3",
    title: "Cozy Mountain Cabin with Fireplace",
    location: "Big Bear, California",
    coordinates: { lat: 34.2439, lng: -116.9114 },
    pricePerNight: 195,
    totalPrice: 1170,
    rating: 4.92,
    reviewCount: 156,
    images: [
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80",
    ],
    host: {
      name: "Emily Rodriguez",
      isSuperhost: false,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    },
    amenities: ["WiFi", "Fireplace", "Kitchen", "Hot Tub", "Parking"],
    propertyType: "Cabin",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    isWishlisted: false,
  },
  {
    id: "4",
    title: "Stunning Desert Oasis with Pool",
    location: "Palm Springs, California",
    coordinates: { lat: 33.8303, lng: -116.5453 },
    pricePerNight: 320,
    totalPrice: 1920,
    rating: 4.89,
    reviewCount: 73,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    ],
    host: {
      name: "David Kim",
      isSuperhost: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    },
    amenities: ["WiFi", "Pool", "Kitchen", "Air Conditioning", "Parking"],
    propertyType: "House",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    isWishlisted: false,
  },
  {
    id: "5",
    title: "Charming Coastal Cottage",
    location: "Santa Barbara, California",
    coordinates: { lat: 34.4208, lng: -119.6982 },
    pricePerNight: 225,
    totalPrice: 1350,
    rating: 4.94,
    reviewCount: 112,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    host: {
      name: "Jessica Liu",
      isSuperhost: true,
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&q=80",
    },
    amenities: ["WiFi", "Garden", "Kitchen", "Beach Access", "Parking"],
    propertyType: "Cottage",
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    isWishlisted: false,
  },
  {
    id: "6",
    title: "Elegant Hollywood Hills Estate",
    location: "Hollywood, California",
    coordinates: { lat: 34.1341, lng: -118.3215 },
    pricePerNight: 550,
    totalPrice: 3300,
    rating: 4.98,
    reviewCount: 87,
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    ],
    host: {
      name: "Alexander Pierce",
      isSuperhost: true,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    },
    amenities: ["WiFi", "Pool", "Kitchen", "Gym", "City Views", "Parking"],
    propertyType: "Estate",
    guests: 10,
    bedrooms: 5,
    bathrooms: 4,
    isWishlisted: false,
  },
  {
    id: "7",
    title: "Rustic Vineyard Retreat",
    location: "Temecula, California",
    coordinates: { lat: 33.4936, lng: -117.1484 },
    pricePerNight: 275,
    totalPrice: 1650,
    rating: 4.91,
    reviewCount: 64,
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    ],
    host: {
      name: "Olivia Martinez",
      isSuperhost: false,
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
    },
    amenities: ["WiFi", "Kitchen", "Vineyard Views", "Fire Pit", "Parking"],
    propertyType: "Villa",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    isWishlisted: false,
  },
  {
    id: "8",
    title: "Minimalist Beach Bungalow",
    location: "Venice Beach, California",
    coordinates: { lat: 33.9850, lng: -118.4695 },
    pricePerNight: 310,
    totalPrice: 1860,
    rating: 4.86,
    reviewCount: 98,
    images: [
      "https://images.unsplash.com/photo-1499916078039-922301b0eb9b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753104-e16c9b7d0f5e?w=800&q=80",
    ],
    host: {
      name: "Ryan Cooper",
      isSuperhost: true,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    },
    amenities: ["WiFi", "Kitchen", "Beach Access", "Bike Rental", "Parking"],
    propertyType: "Bungalow",
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    isWishlisted: false,
  },
];
