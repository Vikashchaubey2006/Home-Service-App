import { createContext, useState, useCallback } from 'react'
import { generateBookingId } from '../utils/helpers'
import { STORAGE_KEYS } from '../constants/appConstants'

const BookingContext = createContext(null)

const initialBookingState = {
  bookingId: null,
  service: null,
  provider: null,
  selectedDate: '',
  selectedTime: '',
  address: null,
  paymentMethod: null,
  specialInstructions: '',
  status: null,
  totalAmount: 0,
  createdAt: null,
}

export const BookingProvider = ({ children }) => {
  const [currentBooking, setCurrentBooking] = useState(initialBookingState)
  const [bookingHistory, setBookingHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('homeserve_bookings')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState(null)

  const setService = useCallback((service) => {
    setCurrentBooking((prev) => ({
      ...prev,
      service,
      totalAmount: service?.discountedPrice || service?.price || 0,
    }))
  }, [])

  const setProvider = useCallback((provider) => {
    setCurrentBooking((prev) => ({ ...prev, provider }))
  }, [])

  const setDateTime = useCallback((date, time) => {
    setCurrentBooking((prev) => ({
      ...prev,
      selectedDate: date,
      selectedTime: time,
    }))
  }, [])

  const setAddress = useCallback((address) => {
    setCurrentBooking((prev) => ({ ...prev, address }))
  }, [])

  const setPaymentMethod = useCallback((method) => {
    setCurrentBooking((prev) => ({ ...prev, paymentMethod: method }))
  }, [])

  const setSpecialInstructions = useCallback((instructions) => {
    setCurrentBooking((prev) => ({
      ...prev,
      specialInstructions: instructions,
    }))
  }, [])

  const confirmBooking = useCallback(async () => {
    setBookingLoading(true)
    setBookingError(null)
    try {
      // Mock API call — replace with real API later
      await new Promise((res) => setTimeout(res, 1200))

      const confirmedBooking = {
        ...currentBooking,
        bookingId: generateBookingId(),
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      }

      setCurrentBooking(confirmedBooking)

      // Save to history
      setBookingHistory((prev) => {
        const updated = [confirmedBooking, ...prev]
        localStorage.setItem('homeserve_bookings', JSON.stringify(updated))
        return updated
      })

      return { success: true, booking: confirmedBooking }
    } catch (err) {
      setBookingError(err.message)
      return { success: false, error: err.message }
    } finally {
      setBookingLoading(false)
    }
  }, [currentBooking])

  const cancelBooking = useCallback(async (bookingId) => {
    setBookingLoading(true)
    try {
      await new Promise((res) => setTimeout(res, 800))

      setBookingHistory((prev) => {
        const updated = prev.map((b) =>
          b.bookingId === bookingId ? { ...b, status: 'cancelled' } : b
        )
        localStorage.setItem('homeserve_bookings', JSON.stringify(updated))
        return updated
      })

      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally {
      setBookingLoading(false)
    }
  }, [])

  const clearCurrentBooking = useCallback(() => {
    setCurrentBooking(initialBookingState)
    setBookingError(null)
  }, [])

  const getBookingById = useCallback(
    (bookingId) => {
      return bookingHistory.find((b) => b.bookingId === bookingId) || null
    },
    [bookingHistory]
  )

  const value = {
    currentBooking,
    bookingHistory,
    bookingLoading,
    bookingError,
    setService,
    setProvider,
    setDateTime,
    setAddress,
    setPaymentMethod,
    setSpecialInstructions,
    confirmBooking,
    cancelBooking,
    clearCurrentBooking,
    getBookingById,
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}

export default BookingContext