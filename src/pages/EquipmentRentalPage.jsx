import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EquipmentCard from '../components/equipment/EquipmentCard'
import RentalForm from '../components/equipment/RentalForm'
import Modal from '../components/common/Modal'
import Breadcrumb from '../components/common/Breadcrumb'
import useToast from '../hooks/useToast'
import useAuth from '../hooks/useAuth'
import equipment from '../data/equipment'
import { SERVICE_CATEGORIES } from '../constants/appConstants'
import ROUTES from '../constants/routes'
import { formatPrice } from '../utils/helpers'

const filterBtnStyle = (active) => ({
  flexShrink: 0, padding: '8px 16px',
  borderRadius: 'var(--radius-full)',
  border: `1.5px solid ${active ? 'var(--primary)' : 'var(--gray-200)'}`,
  background: active ? 'var(--primary)' : '#fff',
  color: active ? '#fff' : 'var(--gray-600)',
  fontWeight: '600', fontSize: '0.85rem',
  cursor: 'pointer', transition: 'all 0.2s',
  whiteSpace: 'nowrap',
})

const EquipmentRentalPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedEquipment, setSelectedEquipment] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const filtered = selectedCategory === 'all'
    ? equipment
    : equipment.filter((e) => e.category === selectedCategory)

  const handleRent = (item) => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN)
      return
    }
    setSelectedEquipment(item)
    setModalOpen(true)
  }

  const handleConfirmRental = (rentalDetails) => {
    setModalOpen(false)
    toast.success(`Rental confirmed! Total: ${formatPrice(rentalDetails.totalPayable)}`)
  }

  return (
    <div className="container" style={{ paddingTop: '12px', paddingBottom: '60px' }}>
      <Breadcrumb items={[{ label: 'Equipment Rental' }]} />

      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '8px' }}>
          Equipment Rental for Professionals
        </h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '1rem', maxWidth: '600px', margin: 0 }}>
          Rent professional tools and equipment for your service needs. Better tools = better service quality.
        </p>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', marginBottom: '28px' }}>
        <button onClick={() => setSelectedCategory('all')} style={filterBtnStyle(selectedCategory === 'all')}>
          All Equipment
        </button>
        {SERVICE_CATEGORIES.map((cat) => (
          <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} style={filterBtnStyle(selectedCategory === cat.id)}>
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginBottom: '20px' }}>
        {filtered.length} items found
      </p>

      {filtered.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {filtered.map((item) => (
            <EquipmentCard key={item.id} equipment={item} onRent={handleRent} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--gray-400)' }}>
          No equipment found in this category.
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Rent — ${selectedEquipment?.name || ''}`} size="md">
        {selectedEquipment && (
          <RentalForm equipment={selectedEquipment} onConfirm={handleConfirmRental} onCancel={() => setModalOpen(false)} />
        )}
      </Modal>
    </div>
  )
}

export default EquipmentRentalPage