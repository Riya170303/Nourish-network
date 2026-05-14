export type UserRole = 'ngo' | 'donor' | 'volunteer' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  createdAt: Date;
}

export interface NGO {
  id: string;
  userId: string;
  name: string;
  mission: string;
  logo?: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  contactPerson: string;
  phone: string;
  email: string;
  website?: string;
  areasOfOperation: string[];
  servicesOffered: string[];
  verified: boolean;
  createdAt: Date;
}

export interface Donor {
  id: string;
  userId: string;
  name: string;
  type: 'restaurant' | 'grocery' | 'event' | 'individual' | 'other';
  address: string;
  city: string;
  state: string;
  zipCode: string;
  contactPerson: string;
  phone: string;
  email: string;
  verified: boolean;
  createdAt: Date;
}

export interface Volunteer {
  id: string;
  userId: string;
  name: string;
  phone: string;
  email: string;
  skills: string[];
  availability: string[];
  areasOfInterest: string[];
  hoursContributed: number;
  verified: boolean;
  createdAt: Date;
}

export interface FoodDonation {
  id: string;
  donorId: string;
  donorName: string;
  title: string;
  description: string;
  category: 'cooked' | 'packaged' | 'produce' | 'bakery' | 'dairy' | 'other';
  quantity: number;
  unit: string;
  expirationDate: Date;
  pickupAddress: string;
  pickupCity: string;
  pickupWindow: string;
  status: 'available' | 'claimed' | 'picked_up' | 'delivered' | 'expired';
  images?: string[];
  createdAt: Date;
}

export interface PickupRequest {
  id: string;
  donationId: string;
  ngoId: string;
  ngoName: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  requestedAt: Date;
  scheduledPickup?: Date;
  notes?: string;
}

export interface Recipient {
  id: string;
  name: string;
  type: 'shelter' | 'food_bank' | 'community_center' | 'other';
  address: string;
  city: string;
  capacity: number;
  dietaryPreferences?: string[];
  contactPerson: string;
  phone: string;
}

export interface Distribution {
  id: string;
  donationId: string;
  recipientId: string;
  recipientName: string;
  quantity: number;
  distributedAt: Date;
  mealsServed: number;
}

export interface ImpactStats {
  totalMealsSaved: number;
  totalDonations: number;
  activeNGOs: number;
  activeDonors: number;
  activeVolunteers: number;
  foodWasteDiverted: number; // in kg
}
