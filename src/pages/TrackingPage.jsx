import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiPhone, FiCheckCircle, FiClock } from 'react-icons/fi'
import Button from '../components/common/Button'
import useBooking from '../hooks/useBooking'
import { formatDate } from '../utils/helpers'
import ROUTES from '../constants/routes'

const STATUS_TIMELINE = [
  { id: 'confirmed',   label: 'Booking Confirmed',         icon: '✅' },
  { id: 'assigned',   label: 'Professional Assigned',      icon: '👤' },
  { id: 'on_way',     label: 'Professional On The Way',    icon: '🚗' },
  { id: 'arrived',    label: 'Professional Arrived',       icon: '📍' },
  { id: 'in_progress',label: 'Service In Progress',        icon: '🔧' },
  { id: 'completed',  label: 'Service Completed',          icon: '🏠' },
]

const TrackingPage = () => {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const { getBookingById } = useBooking()
  const [currentStatusIndex, setCurrentStatusIndex] = useState(2)

  const booking = getBookingById(bookingId)

  // Simulate live status progression every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStatusIndex((prev) => {
        if (prev < STATUS_TIMELINE.length - 1) return prev + 1
        clearInterval(timer)
        return prev
      })
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px', maxWidth: '660px' }}>

      <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', marginBottom: '6px' }}>
        Track Your Service
      </h1>
      <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginBottom: '28px' }}>
        Booking ID: <strong style={{ color: 'var(--primary)' }}>{bookingId}</strong>
      </p>

      {/* Provider Banner */}
      <div style={{ background: 'var(--primary)', borderRadius: 'var(--radius-xl)', padding: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>
          👷
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ margin: '0 0 4px', fontWeight: '700', color: '#fff', fontSize: '1rem' }}>
            {booking?.provider?.name || 'Rajesh Kumar'}
          </p>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.8)', fontSize: '0.82rem' }}>
            ⭐ {booking?.provider?.rating || '4.9'} • {booking?.provider?.experience || '6'} yrs experience
          </p>
        </div>
        <button style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
          <FiPhone size={16} />
        </button>
      </div>

      {/* ETA Banner */}
      {currentStatusIndex === 2 && (
        <div style={{ background: 'var(--secondary-light)', border: '1px solid var(--secondary)', borderRadius: 'var(--radius-lg)', padding: '14px 18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiClock size={18} color="var(--secondary-dark)" />
          <div>
            <p style={{ margin: 0, fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.9rem' }}>
              Arriving in approximately 15 minutes
            </p>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-500)' }}>
              Professional is on the way to your location
            </p>
          </div>
        </div>
      )}

      {currentStatusIndex === STATUS_TIMELINE.length - 1 && (
        <div style={{ background: 'var(--success-light)', border: '1px solid var(--success)', borderRadius: 'var(--radius-lg)', padding: '14px 18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiCheckCircle size={18} color="var(--success)" />
          <div>
            <p style={{ margin: 0, fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.9rem' }}>Service Completed!</p>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-500)' }}>Please rate your experience</p>
          </div>
        </div>
      )}

      {/* Status Timeline */}
      <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '24px', marginBottom: '20px' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1rem', color: 'var(--gray-900)' }}>
          Service Status
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STATUS_TIMELINE.map((status, index) => {
            const isDone = index <= currentStatusIndex
            const isCurrent = index === currentStatusIndex
            const isLast = index === STATUS_TIMELINE.length - 1

            return (
              <div key={status.id} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%',
                    background: isDone ? (isCurrent ? 'var(--primary)' : 'var(--success)') : 'var(--gray-100)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem', transition: 'all 0.4s',
                    boxShadow: isCurrent ? '0 0 0 6px rgba(27,107,147,0.15)' : 'none',
                  }}>
                    {isDone && !isCurrent
                      ? <FiCheckCircle size={16} color="#fff" />
                      : <span style={{ fontSize: '0.95rem' }}>{status.icon}</span>
                    }
                  </div>
                  {!isLast && (
                    <div style={{ width: '2px', height: '28px', background: isDone ? 'var(--success)' : 'var(--gray-200)', transition: 'background 0.4s', marginTop: '2px' }} />
                  )}
                </div>
                <div style={{ paddingBottom: isLast ? 0 : '16px', paddingTop: '7px' }}>
                  <p style={{ margin: '0 0 2px', fontWeight: isCurrent ? '700' : '500', color: isDone ? 'var(--gray-900)' : 'var(--gray-400)', fontSize: '0.9rem' }}>
                    {status.label}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: isCurrent ? 'var(--primary)' : isDone ? 'var(--success)' : 'var(--gray-300)', fontWeight: '600' }}>
                    {isCurrent ? '⟳ In Progress' : isDone ? '✓ Done' : 'Pending'}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <Button variant="outline" fullWidth onClick={() => navigate(ROUTES.USER_DASHBOARD)}>
        View All Bookings
      </Button>
    </div>
  )
}

export default TrackingPage