export interface Property {
  id: string;
  name: string;
  tagline: string;
  description: string;
  location: {
    city: string;
    area: string;
    address: string;
    distanceToCampus?: string;
  };
  pricePerMonth: number;
  originalPrice?: number;
  securityDeposit: number;
  gender: 'male' | 'female' | 'unisex';
  propertyType: 'hostel' | 'pg' | 'apartment' | 'shared_flat';
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  verified?: boolean;
  images: string[];
  amenities: string[];
  roomTypes: {
    name: string;
    price: number;
    available: number;
    features: string[];
  }[];
  rules: string[];
  host: {
    name: string;
    avatar: string;
    phone: string;
    verified: boolean;
    responseRate: string;
  };
}

export interface BookingRequest {
  propertyId: string;
  propertyName: string;
  roomType: string;
  checkInDate: string;
  durationMonths: number;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  emergencyContact: string;
  totalRent: number;
  securityDeposit: number;
}

export interface FilterState {
  searchQuery: string;
  city: string;
  gender: string;
  minPrice: number;
  maxPrice: number;
  propertyType: string;
  selectedAmenities: string[];
  sortBy: 'price-low' | 'price-high' | 'rating' | 'popular';
}
