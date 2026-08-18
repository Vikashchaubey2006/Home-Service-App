// App Info
export const APP_NAME = 'HomeServe'
export const APP_TAGLINE = 'Professional Home Services at Your Doorstep'
export const APP_EMAIL = 'support@homeserve.in'
export const APP_PHONE = '+91 98765 43210'
export const APP_ADDRESS = 'Varanasi, Uttar Pradesh, India'

// Service Categories
export const SERVICE_CATEGORIES = [
  { id: 'cleaning', label: 'Cleaning', icon: '🧹' },
  { id: 'plumbing', label: 'Plumbing', icon: '🔧' },
  { id: 'electrician', label: 'Electrician', icon: '⚡' },
  { id: 'beauty', label: 'Beauty & Salon', icon: '💄' },
  { id: 'appliance', label: 'Appliance Repair', icon: '🔨' },
  { id: 'carpentry', label: 'Carpentry', icon: '🪚' },
  { id: 'painting', label: 'Painting', icon: '🖌️' },
  { id: 'pest_control', label: 'Pest Control', icon: '🐛' },
]

// Booking Status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
}

export const BOOKING_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export const BOOKING_STATUS_COLORS = {
  pending: 'warning',
  confirmed: 'info',
  in_progress: 'primary',
  completed: 'success',
  cancelled: 'error',
}

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
  { id: 'cash', label: 'Cash on Service', icon: '💵' },
  { id: 'split', label: 'UPI + Cash Split', icon: '🔀' },
]

// Supported Languages
export const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
]

// Sorting Options
export const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest First' },
]

// Price Range Filter
export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'budget', label: 'Under ₹500', min: 0, max: 500 },
  { id: 'mid', label: '₹500 - ₹1500', min: 500, max: 1500 },
  { id: 'premium', label: '₹1500 - ₹3000', min: 1500, max: 3000 },
  { id: 'luxury', label: 'Above ₹3000', min: 3000, max: Infinity },
]

// Rating Filter
export const RATING_FILTERS = [
  { value: 4.5, label: '4.5 & above' },
  { value: 4.0, label: '4.0 & above' },
  { value: 3.5, label: '3.5 & above' },
]

// Equipment Rental Status
export const RENTAL_STATUS = {
  AVAILABLE: 'available',
  RENTED: 'rented',
  MAINTENANCE: 'maintenance',
}

// Time Slots
export const TIME_SLOTS = [
  '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM',
  '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM',
  '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM',
  '07:00 PM', '08:00 PM',
]

// Address Types
export const ADDRESS_TYPES = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'work', label: 'Work', icon: '🏢' },
  { id: 'other', label: 'Other', icon: '📍' },
]

// Notification Types
export const NOTIFICATION_TYPES = {
  BOOKING_CONFIRMED: 'booking_confirmed',
  BOOKING_CANCELLED: 'booking_cancelled',
  PROVIDER_ASSIGNED: 'provider_assigned',
  SERVICE_STARTED: 'service_started',
  SERVICE_COMPLETED: 'service_completed',
  PAYMENT_SUCCESS: 'payment_success',
  OFFER: 'offer',
}

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'homeserve_user',
  TOKEN: 'homeserve_token',
  LANGUAGE: 'homeserve_language',
  CART: 'homeserve_cart',
  ADDRESSES: 'homeserve_addresses',
}