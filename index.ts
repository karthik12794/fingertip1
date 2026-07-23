export type UserRole = 'welcome' | 'role_select' | 'user' | 'supplier' | 'admin';

export type Language = 'en' | 'te' | 'hi';

export type ThemeMode = 'dark' | 'light';

export type FestivalTheme = 'cyber' | 'diwali' | 'christmas' | 'independence';

export type SupplierLevel = 'Level 1' | 'Level 2' | 'Professional' | 'Expert' | 'Master' | 'Elite';

export type ServiceCategory = 
  | 'Electrician'
  | 'Plumber'
  | 'Carpenter'
  | 'Painter'
  | 'Cook'
  | 'Driver'
  | 'Cleaner'
  | 'AC Repair'
  | 'TV Repair'
  | 'RO Service'
  | 'Fridge Repair'
  | 'Washing Machine Repair'
  | 'Beautician'
  | 'Salon'
  | 'Gardener'
  | 'Pest Control'
  | 'Mason'
  | 'Interior Designer'
  | 'CCTV Installation'
  | 'General Worker';

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  phone: string;
  dob?: string;
  age?: number;
  fatherName?: string;
  motherName?: string;
  bloodGroup?: string;
  hobbies?: string;
  photoUrl?: string;
  referralCode: string;
  walletBalance: number;
  loyaltyPoints: number;
  achievements?: string[];
  favoriteCities?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  beforeImg: string;
  afterImg: string;
  category: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  licenseNo: string;
  verified: boolean;
}

export interface SupplierProfile {
  id: string;
  name: string;
  phone: string;
  photoUrl: string;
  age: number;
  experienceYears: number;
  rating: number;
  totalReviews: number;
  category: ServiceCategory;
  state: string;
  city: string;
  address: string;
  hourlyRate: number;
  isVerified: boolean;
  status: 'Available' | 'Busy' | 'Offline';
  level: SupplierLevel;
  badgeTag?: '🔥 Trending' | '⭐ Most Booked' | '🏆 Best Rated' | '💎 Premium';
  isBanned?: boolean;
  banReason?: string;
  banUntil?: string;
  lat: number;
  lng: number;
  distanceKm?: number;
  badges?: string[];
  portfolio?: PortfolioItem[];
  certificates?: CertificateItem[];
  digitalIdNumber?: string;
  responseTimeMinutes?: number;
}

export type BookingStage = 
  | 'Requested'
  | 'Accepted'
  | 'Travelling'
  | 'Reached'
  | 'Working'
  | 'Completed'
  | 'Cancelled';

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  supplierId: string;
  supplierName: string;
  supplierPhone: string;
  supplierCategory: ServiceCategory;
  supplierPhoto: string;
  state: string;
  city: string;
  bookingDate: string;
  bookingTime: string;
  amount: number;
  discount: number;
  finalAmount: number;
  status: BookingStage;
  isEmergency?: boolean;
  userAddress?: string;
  problemDescription?: string;
  ratingGiven?: number;
  reviewGiven?: string;
  createdAt: string;
  estimatedArrivalMinutes?: number;
  currentSupplierDistanceKm?: number;
  requestedAtTimestamp?: number;
  supplierResponseTimeRemaining?: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'request' | 'acceptance' | 'payment' | 'completion' | 'reminder' | 'system';
  relatedId?: string;
}

export interface SupplierReport {
  id: string;
  reporterUserId: string;
  reporterUserName: string;
  supplierId: string;
  supplierName: string;
  reason: 'Verbal Abuse' | 'Late Service' | 'Fraud' | 'Extra Money' | 'Other';
  details?: string;
  status: 'Pending' | 'Investigating' | 'Resolved' | 'Rejected';
  createdAt: string;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'Credit' | 'Withdrawal' | 'Payment' | 'Referral';
  amount: number;
  description: string;
  date: string;
  status: 'Success' | 'Pending' | 'Failed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'supplier' | 'system' | 'bot';
  text: string;
  timestamp: string;
  offeredAmount?: number;
}

export interface Coupon {
  code: string;
  discountPercentage?: number;
  discountFlat?: number;
  minAmount: number;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}
