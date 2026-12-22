export type UserRole = "PLAYER" | "OWNER" | "ADMIN";

export type UserStatus = "ACTIVE" | "BLOCKED";

export type SportType = "FOOTBALL" | "CRICKET" | "BADMINTON" | "TENNIS";

export type BookingStatus =
  | "PENDING"
  | "PAID"
  | "APPROVED"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus = "UNPAID" | "PAID" | "FAILED";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  meta?: PaginationMeta;
  data?: T;
}

export interface UserCounts {
  turfs: number;
  bookings: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatarUrl?: string | null;
  _count?: UserCounts;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthSessionData {
  accessToken: string;
  user: User;
}

export interface Turf {
  id: string;
  name: string;
  sportType: SportType;
  location: string;
  description: string;
  pricePerHour: number;
  imageUrl?: string | null;
  ownerId: string;
  owner?: Pick<User, "id" | "name" | "email">;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type TurfSortOption = "newest" | "price_asc" | "price_desc";

export interface TurfSlotsData {
  allSlots: string[];
  bookedSlots: string[];
  availableSlots: string[];
}

export interface CreateBookingPayload {
  turfId: string;
  bookingDate: string;
  timeSlot: string;
}

export interface CreateBookingResponse {
  booking?: Booking;
  checkoutUrl?: string | null;
  id?: string;
}

export interface VerifyPaymentPayload {
  sessionId: string;
}

export interface VerifyPaymentResponse {
  booking?: Booking;
  id?: string;
  turfId?: string;
  bookingDate?: string;
  timeSlot?: string;
  totalAmount?: number;
  amount?: number;
  status?: BookingStatus;
  paymentStatus?: PaymentStatus;
  turf?: Pick<
    Turf,
    "id" | "name" | "location" | "sportType" | "pricePerHour" | "imageUrl"
  >;
}

export interface Booking {
  id: string;
  turfId: string;
  userId?: string;
  playerId?: string;
  bookingDate: string;
  timeSlot: string;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  stripeSessionId?: string | null;
  paidAt?: string | null;
  checkoutUrl?: string | null;
  turf?: Pick<
    Turf,
    "id" | "name" | "location"
  > & {
    sportType?: SportType;
    pricePerHour?: number;
    imageUrl?: string | null;
  };
  user?: Pick<User, "id" | "name" | "email">;
  player?: Pick<User, "id" | "name" | "email">;
  createdAt?: string;
  updatedAt?: string;
}

export interface BookingsByStatusItem {
  status: BookingStatus;
  count: number;
}

export interface PlayerDashboardStats {
  totalBookings: number;
  activeBookings: number;
  completedBookings: number;
  totalSpent: number;
  bookingsByStatus?: BookingsByStatusItem[];
  recentBookings?: Booking[];
}

export interface RevenueByTurfItem {
  turfId?: string;
  turfName: string;
  revenue: number;
  bookings?: number;
  bookingsCount?: number;
}

export interface OwnerDashboardStats {
  totalTurfs: number;
  totalBookings: number;
  pendingApprovals: number;
  totalRevenue: number;
  bookingsByStatus?: BookingsByStatusItem[];
  revenueByTurf: RevenueByTurfItem[];
}

export interface RevenueByDateItem {
  date: string;
  revenue: number;
  count?: number;
  bookingsCount?: number;
}

export interface UsersByRoleItem {
  role: UserRole;
  count: number;
}

export interface AdminDashboardStats {
  totalUsers: number;
  totalTurfs: number;
  totalBookings: number;
  totalRevenue: number;
  revenueByDate: RevenueByDateItem[];
  usersByRole: UsersByRoleItem[];
  bookingsByStatus?: BookingsByStatusItem[];
}

export interface PaymentRecord {
  id: string;
  turfId?: string;
  playerId?: string;
  stripeSessionId: string | null;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  bookingDate: string;
  timeSlot: string;
  paidAt?: string | null;
  player: Pick<User, "id" | "name" | "email">;
  turf: Pick<Turf, "id" | "name" | "sportType"> & { location?: string };
  createdAt: string;
}

export interface AdminPaymentsSummary {
  totalPaidAmount: number;
  totalTransactions: number;
}

export interface AdminPaymentsResponse {
  summary: AdminPaymentsSummary;
  payments: PaymentRecord[];
}

export interface JwtPayload {
  id?: string;
  userId?: string;
  email?: string;
  role: UserRole;
  exp: number;
  iat?: number;
}
