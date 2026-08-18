const ROUTES = {
  // Public Routes
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  FAQ: '/faq',

  // Auth Routes
  LOGIN: '/login',
  REGISTER: '/register',

  // Service Routes
  SERVICES: '/services',
  SERVICE_DETAIL: '/services/:id',
  SERVICE_DETAIL_PATH: (id) => `/services/${id}`,

  // Booking Routes
  BOOKING: '/booking/:serviceId',
  BOOKING_PATH: (serviceId) => `/booking/${serviceId}`,
  PAYMENT: '/payment',
  ORDER_CONFIRMATION: '/order-confirmation',
  TRACKING: '/tracking/:bookingId',
  TRACKING_PATH: (bookingId) => `/tracking/${bookingId}`,

  // User Routes
  USER_DASHBOARD: '/dashboard',
  PROVIDER_PROFILE: '/provider/:id',
  PROVIDER_PROFILE_PATH: (id) => `/provider/${id}`,

  // Provider Routes
  PROVIDER_DASHBOARD: '/provider-dashboard',

  // Equipment Routes
  EQUIPMENT_RENTAL: '/equipment-rental',

  // Wishlist
  WISHLIST: '/wishlist',

  // Comparison
  COMPARISON: '/comparison',

  // Subscription
  SUBSCRIPTION: '/subscription',

  // Chat
  CHAT: '/chat',

  // Admin Routes
  ADMIN_DASHBOARD: '/admin',
  ADMIN_SERVICES: '/admin/services',
  ADMIN_PROVIDERS: '/admin/providers',
  ADMIN_BOOKINGS: '/admin/bookings',

  // Fallback
  NOT_FOUND: '*',
}

export default ROUTES