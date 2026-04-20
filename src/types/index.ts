export type ServiceType = 'regular' | 'move-in' | 'move-out' | 'routine';
export type ReservationStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type UserRole = 'user' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  role: UserRole;
  createdAt: any;
}

export interface Reservation {
  id: string;
  userId: string;
  name: string;
  contact: string;
  address: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  status: ReservationStatus;
  requests: string;
  createdAt: any;
  updatedAt?: any;
}
