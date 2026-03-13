export type UserRole = 'admin' | 'artist' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
}

export interface Artist {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  bio: string;
  specialties: string[];
  commissionRate: number; // percentage
  isActive: boolean;
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: string;
  isActive: boolean;
  createdAt: string;
}

export type PaymentMethod = 'cash' | 'gcash';
export type PaymentStatus = 'pending' | 'verified' | 'rejected';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  artistId: string;
  artistName: string;
  date: string;
  time: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentProof?: string; // for GCash screenshots
  status: BookingStatus;
  createdAt: string;
  completedAt?: string;
}

export interface Transaction {
  id: string;
  bookingId: string;
  artistId: string;
  artistName: string;
  serviceName: string;
  amount: number;
  commission: number;
  artistEarnings: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  date: string;
  createdAt: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  artistId: string;
  date: string;
  time: string;
  notes: string;
  paymentMethod: PaymentMethod;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface GCashPaymentDetails {
  referenceNumber: string;
  screenshotUrl?: string;
  paidAt: string;
}
