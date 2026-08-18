import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiCalendar, FiMapPin, FiUser } from 'react-icons/fi'
import Button from '../components/common/Button'
import useBooking from '../hooks/useBooking'
import { formatDate, formatPrice } from '../utils/helpers'
import ROUTES from '../constants/routes'

const OrderConfirmationPage = () => {
  const { currentBooking, clearCurrentBooking } = useBooking()
  const navigate = useNavigate()

  useEffect(() => {
    if (!currentBooking?.bookingId) navigate(ROUTES.HOME)
  }, [])

  if (!currentBooking?.bookingId) return null

  const { bookingId, service, provider, selectedDate, selectedTime, address, totalAmount } = currentBooking

  return (
    <div style={{ minHeight: 'calc(100vh - var(--navbar-height))', background: 'var(--gray-50)', padding: '40px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: '540px', width: '100%' }}>

        {/* Success Banner */}
        <div style={{ textAlign: 'center', background: '#fff', borderRadius: 'var(--radius-2xl)', padding: '36px', marginBottom: '20px', boxShadow: 'var(--shadow-card)' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--success-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <FiCheckCircle size={36} color="var(--success)" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: '1.6rem', margin: '0 0 8px' }}>
            Booking Confirmed! 🎉
          </h1>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.95rem', marginBottom: '20px' }}>
            Your service has been successfully booked.
          </p>
          <div style={{ background: 'var(--primary-light)', borderRadius: 'var(--radius-lg)', padding: '12px 20px', display: 'inline-block' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-400)', display: 'block' }}>Booking ID</span>
            <p style={{ margin: 0, fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem', letterSpacing: '0.05em' }}>{bookingId}</p>
          </div>
        </div>

        {/* Booking Details */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', padding: '24px', marginBottom: '20px', boxShadow: 'var(--shadow-card)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '16px', fontSize: '1rem', color: 'var(--gray-900)' }}>
            Booking Details
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={rowStyle}>
              <span style={labelStyle}>Service</span>
              <span style={valueStyle}>{service?.name}</span>
            </div>
            {provider && (
              <div style={rowStyle}>
                <span style={labelStyle}><FiUser size={13} style={{ marginRight: '4px' }} />Professional</span>
                <span style={valueStyle}>{provider.name}</span>
              </div>
            )}
            {selectedDate && (
              <div style={rowStyle}>
                <span style={labelStyle}><FiCalendar size={13} style={{ marginRight: '4px' }} />Date & Time</span>
                <span style={valueStyle}>{formatDate(selectedDate)} at {selectedTime}</span>
              </div>
            )}
            {address && (
              <div style={rowStyle}>
                <span style={labelStyle}><FiMapPin size={13} style={{ marginRight: '4px' }} />Address</span>
                <span style={valueStyle}>{address.line1}, {address.city}</span>
              </div>
            )}
            <div style={{ ...rowStyle, borderTop: '1px dashed var(--gray-200)', paddingTop: '12px', marginTop: '4px' }}>
              <span style={{ fontWeight: '700', color: 'var(--gray-900)' }}>Total Paid</span>
              <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem' }}>{formatPrice(totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Button size="lg" fullWidth onClick={() => navigate(ROUTES.TRACKING_PATH(bookingId))}>
            Track My Service
          </Button>
          <Button variant="outline" size="lg" fullWidth onClick={() => navigate(ROUTES.USER_DASHBOARD)}>
            View All Bookings
          </Button>
          <Button variant="ghost" fullWidth onClick={() => { clearCurrentBooking(); navigate(ROUTES.HOME) }}>
            Back to Home
          </Button>
        </div>

      </div>
    </div>
  )
}

const rowStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }
const labelStyle = { fontSize: '0.85rem', color: 'var(--gray-400)', display: 'flex', alignItems: 'center', flexShrink: 0 }
const valueStyle = { fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-800)', textAlign: 'right' }

export default OrderConfirmationPage