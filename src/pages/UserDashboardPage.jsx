import { useState } from 'react'
import { FiCalendar, FiCheckCircle, FiClock, FiTrendingUp } from 'react-icons/fi'
import BookingCard from '../components/user/BookingCard'
import ProfileForm from '../components/user/ProfileForm'
import AddressBook from '../components/user/AddressBook'
import Loader from '../components/common/Loader'
import useAuth from '../hooks/useAuth'
import useBooking from '../hooks/useBooking'
import { formatPrice, getGreeting } from '../utils/helpers'
import { BOOKING_STATUS } from '../constants/appConstants'

const TABS = [
  { id: 'upcoming', label: 'Upcoming', icon: FiClock },
  { id: 'past', label: 'Past Bookings', icon: FiCheckCircle },
  { id: 'profile', label: 'My Profile', icon: FiCalendar },
  { id: 'addresses', label: 'Addresses', icon: FiTrendingUp },
]

const UserDashboardPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  const { user, loading } = useAuth()
  const { bookingHistory } = useBooking()

  if (loading) return <Loader type="fullpage" />

  const upcomingBookings = bookingHistory.filter((b) =>
    [BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED, BOOKING_STATUS.IN_PROGRESS].includes(b.status)
  )
  const pastBookings = bookingHistory.filter((b) =>
    [BOOKING_STATUS.COMPLETED, BOOKING_STATUS.CANCELLED].includes(b.status)
  )
  const totalSpent = bookingHistory
    .filter((b) => b.status === BOOKING_STATUS.COMPLETED)
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0)

  const stats = [
    { label: 'Total Bookings', value: bookingHistory.length, icon: '📋', color: 'var(--primary-light)', textColor: 'var(--primary)' },
    { label: 'Upcoming', value: upcomingBookings.length, icon: '⏳', color: 'var(--warning-light)', textColor: 'var(--warning)' },
    { label: 'Completed', value: pastBookings.filter((b) => b.status === BOOKING_STATUS.COMPLETED).length, icon: '✅', color: 'var(--success-light)', textColor: 'var(--success)' },
    { label: 'Total Spent', value: formatPrice(totalSpent), icon: '💳', color: 'var(--info-light)', textColor: 'var(--info)' },
  ]

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', margin: '0 0 4px' }}>{getGreeting()} 👋</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', margin: 0 }}>
          {user?.name}
        </h1>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{ background: stat.color, borderRadius: 'var(--radius-xl)', padding: '18px' }}>
            <div style={{ fontSize: '1.6rem', marginBottom: '8px' }}>{stat.icon}</div>
            <p style={{ margin: '0 0 4px', fontSize: '1.4rem', fontWeight: '800', color: stat.textColor, fontFamily: 'var(--font-heading)' }}>
              {stat.value}
            </p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-600)', fontWeight: '500' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', borderBottom: '1.5px solid var(--gray-200)', marginBottom: '24px', overflowX: 'auto' }}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '10px 18px', background: 'none', border: 'none',
              borderBottom: activeTab === id ? '2px solid var(--primary)' : '2px solid transparent',
              color: activeTab === id ? 'var(--primary)' : 'var(--gray-500)',
              fontWeight: activeTab === id ? '700' : '500',
              fontSize: '0.9rem', cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'upcoming' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {upcomingBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-400)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '12px' }}>📭</p>
              <p style={{ margin: 0 }}>No upcoming bookings. Book a service to get started!</p>
            </div>
          ) : (
            upcomingBookings.map((booking) => <BookingCard key={booking.bookingId} booking={booking} />)
          )}
        </div>
      )}

      {activeTab === 'past' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {pastBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-400)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '12px' }}>📋</p>
              <p style={{ margin: 0 }}>No past bookings yet.</p>
            </div>
          ) : (
            pastBookings.map((booking) => <BookingCard key={booking.bookingId} booking={booking} />)
          )}
        </div>
      )}

      {activeTab === 'profile' && <ProfileForm />}
      {activeTab === 'addresses' && <AddressBook />}
    </div>
  )
}

export default UserDashboardPage