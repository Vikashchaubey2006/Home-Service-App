import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCalendar, FiClock, FiMapPin, FiUser, FiXCircle } from 'react-icons/fi'
import Button from '../common/Button'
import { formatPrice, formatDate, getStatusBadgeClass } from '../../utils/helpers'
import { BOOKING_STATUS, BOOKING_STATUS_LABELS } from '../../constants/appConstants'
import ROUTES from '../../constants/routes'
import useBooking from '../../hooks/useBooking'
import useToast from '../../hooks/useToast'

const BookingCard = ({ booking }) => {
  const [cancelling, setCancelling] = useState(false)
  const navigate = useNavigate()
  const { cancelBooking } = useBooking()
  const toast = useToast()

  if (!booking || !booking.service) return null

  const { service, provider, selectedDate, selectedTime, status, totalAmount, bookingId } = booking

  const canCancel = status === BOOKING_STATUS.PENDING || status === BOOKING_STATUS.CONFIRMED
  const canTrack = status === BOOKING_STATUS.CONFIRMED || status === BOOKING_STATUS.IN_PROGRESS

  const handleCancel = async () => {
    setCancelling(true)
    const result = await cancelBooking(bookingId)
    setCancelling(false)
    if (result.success) {
      toast.success('Booking cancelled successfully')
    } else {
      toast.error('Failed to cancel booking')
    }
  }

  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--gray-200)', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid var(--gray-100)', flexWrap: 'wrap', gap: '8px' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--gray-400)', fontWeight: '600' }}>
          Booking ID: {bookingId}
        </span>
        <span className={`badge ${getStatusBadgeClass(status)}`}>
          {BOOKING_STATUS_LABELS[status] || status}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
          <img
            src={service.image} alt={service.name}
            style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }}
            onError={(e) => { e.target.style.display = 'none' }}
          />
          <div>
            <h4 style={{ margin: '0 0 4px', fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '0.95rem', color: 'var(--gray-900)' }}>
              {service.name}
            </h4>
            <span style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--primary)' }}>
              {formatPrice(totalAmount)}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
          {selectedDate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.83rem', color: 'var(--gray-600)' }}>
              <FiCalendar size={14} color="var(--gray-400)" />
              {formatDate(selectedDate)}
              <FiClock size={14} color="var(--gray-400)" style={{ marginLeft: '8px' }} />
              {selectedTime}
            </div>
          )}
          {provider && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.83rem', color: 'var(--gray-600)' }}>
              <FiUser size={14} color="var(--gray-400)" />
              {provider.name}
            </div>
          )}
          {booking.address && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.83rem', color: 'var(--gray-600)' }}>
              <FiMapPin size={14} color="var(--gray-400)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <span>{booking.address.line1}, {booking.address.city} - {booking.address.pincode}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {canTrack && (
            <Button size="sm" variant="primary" onClick={() => navigate(ROUTES.TRACKING_PATH(bookingId))}>
              Track Service
            </Button>
          )}
          {status === BOOKING_STATUS.COMPLETED && (
            <Button size="sm" variant="outline">
              Leave Review
            </Button>
          )}
          {canCancel && (
            <Button
              size="sm" variant="ghost"
              icon={<FiXCircle size={14} />}
              loading={cancelling}
              onClick={handleCancel}
              style={{ color: 'var(--error)' }}
            >
              Cancel Booking
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookingCard