import { useState } from 'react'
import { FiUsers, FiShoppingBag, FiCalendar, FiDollarSign } from 'react-icons/fi'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminStatsCard from '../components/admin/AdminStatsCard'
import { formatPrice } from '../utils/helpers'
import services from '../data/services'
import providers from '../data/providers'

const AdminDashboardPage = () => {
  const totalRevenue = services.reduce((s, svc) => s + (svc.discountedPrice || svc.price) * Math.floor(svc.bookingCount / 100), 0)
  const totalBookings = services.reduce((s, svc) => s + svc.bookingCount, 0)

  const stats = [
    { title: 'Total Revenue', value: formatPrice(totalRevenue), icon: '💰', color: '#10b981', change: '12.5%', changeType: 'up' },
    { title: 'Total Bookings', value: totalBookings.toLocaleString(), icon: '📋', color: '#1b6b93', change: '8.2%', changeType: 'up' },
    { title: 'Active Providers', value: providers.length, icon: '👷', color: '#f59e0b', change: '3.1%', changeType: 'up' },
    { title: 'Total Services', value: services.length, icon: '🛠️', color: '#8b5cf6', change: '2 new', changeType: 'up' },
  ]

  const recentBookings = [
    { id: 'HS001', service: 'AC Service', customer: 'Rohit Sharma', amount: 599, status: 'completed' },
    { id: 'HS002', service: 'Deep Cleaning', customer: 'Priya Verma', amount: 1199, status: 'in_progress' },
    { id: 'HS003', service: 'Pipe Repair', customer: 'Amit Kumar', amount: 349, status: 'confirmed' },
    { id: 'HS004', service: 'Hair Styling', customer: 'Sonal Gupta', amount: 499, status: 'pending' },
    { id: 'HS005', service: 'Electrician', customer: 'Rajesh Singh', amount: 249, status: 'completed' },
  ]

  const statusColors = {
    completed: 'var(--success)', in_progress: 'var(--primary)',
    confirmed: 'var(--info)', pending: 'var(--warning)',
  }

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: '1.6rem', margin: '0 0 4px' }}>
            Admin Dashboard
          </h1>
          <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Welcome back! Here's what's happening today.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
          {stats.map((stat) => <AdminStatsCard key={stat.title} {...stat} />)}
        </div>

        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--gray-100)' }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1rem', color: 'var(--gray-900)' }}>
              Recent Bookings
            </h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--gray-50)' }}>
                {['Booking ID', 'Service', 'Customer', 'Amount', 'Status'].map((h) => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} style={{ borderBottom: '1px solid var(--gray-100)' }}>
                  <td style={td}><span style={{ color: 'var(--primary)', fontWeight: '700' }}>{booking.id}</span></td>
                  <td style={td}>{booking.service}</td>
                  <td style={td}>{booking.customer}</td>
                  <td style={td}>{formatPrice(booking.amount)}</td>
                  <td style={td}>
                    <span style={{ background: `${statusColors[booking.status]}22`, color: statusColors[booking.status], padding: '3px 10px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'capitalize' }}>
                      {booking.status.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const td = { padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gray-700)' }

export default AdminDashboardPage