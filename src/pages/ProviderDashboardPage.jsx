import { useState } from 'react'
import { FiBriefcase, FiDollarSign, FiStar, FiTool } from 'react-icons/fi'
import ProfileForm from '../components/user/ProfileForm'
import EquipmentCard from '../components/equipment/EquipmentCard'
import Modal from '../components/common/Modal'
import RentalForm from '../components/equipment/RentalForm'
import useAuth from '../hooks/useAuth'
import useToast from '../hooks/useToast'
import equipment from '../data/equipment'
import { formatPrice } from '../utils/helpers'

const TABS = [
  { id: 'overview', label: 'Overview', icon: FiBriefcase },
  { id: 'equipment', label: 'Equipment Rental', icon: FiTool },
  { id: 'earnings', label: 'Earnings', icon: FiDollarSign },
  { id: 'profile', label: 'My Profile', icon: FiStar },
]

const mockEarnings = [
  { month: 'January', jobs: 28, amount: 14200 },
  { month: 'February', jobs: 32, amount: 16800 },
  { month: 'March', jobs: 25, amount: 13100 },
  { month: 'April', jobs: 36, amount: 19400 },
  { month: 'May', jobs: 40, amount: 21600 },
  { month: 'June', jobs: 34, amount: 18200 },
]

const ProviderDashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedEquipment, setSelectedEquipment] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const { user } = useAuth()
  const toast = useToast()

  const totalEarnings = mockEarnings.reduce((s, m) => s + m.amount, 0)
  const totalJobs = mockEarnings.reduce((s, m) => s + m.jobs, 0)

  const stats = [
    { label: 'Total Jobs', value: totalJobs, icon: '📋', color: 'var(--primary-light)', textColor: 'var(--primary)' },
    { label: 'Total Earnings', value: formatPrice(totalEarnings), icon: '💰', color: 'var(--success-light)', textColor: 'var(--success)' },
    { label: 'Avg Rating', value: user?.rating || '4.9 ⭐', icon: '⭐', color: 'var(--warning-light)', textColor: 'var(--warning)' },
    { label: 'On-Time Rate', value: '96%', icon: '⏱️', color: 'var(--info-light)', textColor: 'var(--info)' },
  ]

  const handleRentEquipment = (item) => {
    setSelectedEquipment(item)
    setModalOpen(true)
  }

  const handleConfirmRental = (details) => {
    setModalOpen(false)
    toast.success(`Equipment booked! Pickup on ${details.startDate}`)
  }

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', margin: '0 0 4px' }}>Provider Dashboard 🔧</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', margin: 0 }}>
          Welcome, {user?.name}
        </h1>
      </div>

      {/* Stats */}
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '16px', fontSize: '1rem' }}>
            Monthly Performance
          </h3>
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)' }}>
                  <th style={th}>Month</th>
                  <th style={th}>Jobs Done</th>
                  <th style={th}>Earnings</th>
                  <th style={th}>Avg per Job</th>
                </tr>
              </thead>
              <tbody>
                {mockEarnings.map((row, i) => (
                  <tr key={row.month} style={{ borderBottom: i < mockEarnings.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                    <td style={td}>{row.month}</td>
                    <td style={td}>{row.jobs}</td>
                    <td style={{ ...td, fontWeight: '700', color: 'var(--success)' }}>{formatPrice(row.amount)}</td>
                    <td style={td}>{formatPrice(Math.round(row.amount / row.jobs))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Equipment Tab */}
      {activeTab === 'equipment' && (
        <div>
          <p style={{ color: 'var(--gray-500)', marginBottom: '20px', fontSize: '0.9rem' }}>
            Rent professional tools to deliver better quality service to your customers.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {equipment.map((item) => (
              <EquipmentCard key={item.id} equipment={item} onRent={handleRentEquipment} />
            ))}
          </div>
        </div>
      )}

      {/* Earnings Tab */}
      {activeTab === 'earnings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'var(--success-light)', borderRadius: 'var(--radius-xl)', padding: '24px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 4px', fontSize: '0.9rem', color: 'var(--gray-500)' }}>Total Lifetime Earnings</p>
            <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: '800', color: 'var(--success)', fontFamily: 'var(--font-heading)' }}>
              {formatPrice(totalEarnings)}
            </p>
          </div>
          {mockEarnings.map((row) => (
            <div key={row.month} style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: 0, fontWeight: '600', color: 'var(--gray-900)' }}>{row.month}</p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-400)' }}>{row.jobs} jobs completed</p>
              </div>
              <span style={{ fontWeight: '800', color: 'var(--success)', fontSize: '1.05rem' }}>{formatPrice(row.amount)}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'profile' && <ProfileForm />}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Rent — ${selectedEquipment?.name || ''}`} size="md">
        {selectedEquipment && (
          <RentalForm equipment={selectedEquipment} onConfirm={handleConfirmRental} onCancel={() => setModalOpen(false)} />
        )}
      </Modal>
    </div>
  )
}

const th = { padding: '12px 20px', textAlign: 'left', fontSize: '0.78rem', fontWeight: '700', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.04em' }
const td = { padding: '13px 20px', fontSize: '0.875rem', color: 'var(--gray-700)' }

export default ProviderDashboardPage