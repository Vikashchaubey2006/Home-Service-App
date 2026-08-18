// Format price in Indian Rupees
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

// Format date to readable string
export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-IN', options)
}

// Format date to short string
export const formatDateShort = (dateString) => {
  const options = { month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-IN', options)
}

// Get days from today
export const getDaysFromToday = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}

// Format time ago
export const timeAgo = (dateString) => {
  const now = new Date()
  const date = new Date(dateString)
  const seconds = Math.floor((now - date) / 1000)

  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} mins ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`
  return formatDateShort(dateString)
}

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

// Calculate discount percentage
export const getDiscountPercent = (original, discounted) => {
  if (!original || !discounted) return 0
  return Math.round(((original - discounted) / original) * 100)
}

// Calculate total material cost
export const calculateMaterialTotal = (materials) => {
  if (!materials || materials.length === 0) return 0
  return materials.reduce((sum, item) => sum + item.total, 0)
}

// Calculate grand total (materials + labor)
export const calculateGrandTotal = (materials, laborCost) => {
  return calculateMaterialTotal(materials) + laborCost
}

// Calculate tax amount (18% GST)
export const calculateTax = (amount, rate = 0.18) => {
  return Math.round(amount * rate)
}

// Generate random booking ID
export const generateBookingId = () => {
  const prefix = 'HS'
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `${prefix}${timestamp}${random}`
}

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '?'
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// Validate email
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// Validate Indian phone number
export const validatePhone = (phone) => {
  const regex = /^[6-9]\d{9}$/
  return regex.test(phone.replace(/\s/g, ''))
}

// Validate password (min 8 chars, 1 uppercase, 1 number)
export const validatePassword = (password) => {
  const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/
  return regex.test(password)
}

// Get badge color class based on status
export const getStatusBadgeClass = (status) => {
  const map = {
    pending: 'badge-warning',
    confirmed: 'badge-primary',
    in_progress: 'badge-info',
    completed: 'badge-success',
    cancelled: 'badge-error',
    available: 'badge-success',
    rented: 'badge-warning',
    maintenance: 'badge-error',
  }
  return map[status] || 'badge-primary'
}

// Filter services by search query
export const filterBySearch = (items, query, fields) => {
  if (!query) return items
  const q = query.toLowerCase()
  return items.filter((item) =>
    fields.some((field) => item[field]?.toLowerCase().includes(q))
  )
}

// Sort services
export const sortItems = (items, sortBy) => {
  const sorted = [...items]
  switch (sortBy) {
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'price_low':
      return sorted.sort((a, b) => (a.discountedPrice || a.price) - (b.discountedPrice || b.price))
    case 'price_high':
      return sorted.sort((a, b) => (b.discountedPrice || b.price) - (a.discountedPrice || a.price))
    case 'popular':
      return sorted.sort((a, b) => b.bookingCount - a.bookingCount)
    case 'newest':
      return sorted.sort((a, b) => b.id.localeCompare(a.id))
    default:
      return sorted
  }
}

// Filter by price range
export const filterByPrice = (items, min, max) => {
  return items.filter((item) => {
    const price = item.discountedPrice || item.price
    return price >= min && price <= max
  })
}

// Filter by minimum rating
export const filterByRating = (items, minRating) => {
  if (!minRating) return items
  return items.filter((item) => item.rating >= minRating)
}

// Filter by category
export const filterByCategory = (items, category) => {
  if (!category || category === 'all') return items
  return items.filter((item) => item.category === category)
}

// Debounce function
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Format phone number for display
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  return phone
}

// Get providers for a service category
export const getProvidersByCategory = (providers, category) => {
  return providers.filter((p) => p.specializations.includes(category))
}

// Calculate average rating
export const calculateAverageRating = (reviews) => {
  if (!reviews || reviews.length === 0) return 0
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
  return (sum / reviews.length).toFixed(1)
}

// Check if date is today
export const isToday = (dateString) => {
  const today = new Date().toISOString().split('T')[0]
  return dateString === today
}

// Get greeting based on time
export const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}