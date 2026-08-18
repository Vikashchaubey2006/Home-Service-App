import { useState } from 'react'
import { FiHome, FiBriefcase, FiMapPin, FiPlus, FiTrash2 } from 'react-icons/fi'
import Button from '../common/Button'
import Modal from '../common/Modal'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'
import { ADDRESS_TYPES } from '../../constants/appConstants'

const AddressBook = () => {
  const { user, addAddress, removeAddress } = useAuth()
  const toast = useToast()
  const addresses = user?.addresses || []

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ type: 'home', line1: '', line2: '', city: '', pincode: '', landmark: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const getTypeIcon = (type) => {
    if (type === 'home') return <FiHome size={16} />
    if (type === 'work') return <FiBriefcase size={16} />
    return <FiMapPin size={16} />
  }

  const handleAdd = () => {
    if (!form.line1 || !form.city || !form.pincode) {
      setError('Please fill in all required fields')
      return
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      setError('Please enter a valid 6-digit pincode')
      return
    }
    addAddress(form)
    toast.success('Address added successfully')
    setForm({ type: 'home', line1: '', line2: '', city: '', pincode: '', landmark: '' })
    setError('')
    setModalOpen(false)
  }

  const handleRemove = (id) => {
    removeAddress(id)
    toast.success('Address removed')
  }

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', fontSize: '1.1rem' }}>
          Saved Addresses
        </h3>
        <Button size="sm" icon={<FiPlus size={14} />} onClick={() => setModalOpen(true)}>
          Add New
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--gray-400)' }}>
          <FiMapPin size={32} style={{ marginBottom: '12px' }} />
          <p style={{ margin: 0, fontSize: '0.9rem' }}>No saved addresses yet. Add one to get started!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {addresses.map((addr) => (
            <div key={addr.id} style={{
              display: 'flex', gap: '12px', alignItems: 'flex-start',
              border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-lg)', padding: '14px',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'var(--primary-light)', color: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                {getTypeIcon(addr.type)}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 4px', fontWeight: '700', fontSize: '0.875rem', color: 'var(--gray-900)', textTransform: 'capitalize' }}>
                  {addr.type}
                </p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--gray-600)', lineHeight: '1.6' }}>
                  {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}, {addr.city} - {addr.pincode}
                  {addr.landmark && <><br />Landmark: {addr.landmark}</>}
                </p>
              </div>
              <button
                onClick={() => handleRemove(addr.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error)', padding: '4px', flexShrink: 0 }}
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Address Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add New Address" size="md">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          {ADDRESS_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setForm((prev) => ({ ...prev, type: type.id }))}
              style={{
                flex: 1, padding: '10px', borderRadius: 'var(--radius-md)',
                border: `1.5px solid ${form.type === type.id ? 'var(--primary)' : 'var(--gray-200)'}`,
                background: form.type === type.id ? 'var(--primary-light)' : '#fff',
                color: form.type === type.id ? 'var(--primary)' : 'var(--gray-600)',
                cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              }}
            >
              <span>{type.icon}</span> {type.label}
            </button>
          ))}
        </div>

        <div className="form-group">
          <label className="form-label">Flat / House No., Building Name *</label>
          <input className="form-input" name="line1" value={form.line1} onChange={handleChange} placeholder="e.g. 302, Shanti Apartments" />
        </div>
        <div className="form-group">
          <label className="form-label">Area, Street, Sector</label>
          <input className="form-input" name="line2" value={form.line2} onChange={handleChange} placeholder="e.g. Sigra, Near City Mall" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">City *</label>
            <input className="form-input" name="city" value={form.city} onChange={handleChange} placeholder="e.g. Varanasi" />
          </div>
          <div className="form-group">
            <label className="form-label">Pincode *</label>
            <input className="form-input" name="pincode" value={form.pincode} onChange={handleChange} placeholder="e.g. 221001" maxLength={6} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Landmark (Optional)</label>
          <input className="form-input" name="landmark" value={form.landmark} onChange={handleChange} placeholder="e.g. Near XYZ School" />
        </div>

        {error && <p style={{ color: 'var(--error)', fontSize: '0.875rem', margin: '0 0 12px' }}>{error}</p>}

        <Button fullWidth onClick={handleAdd}>Save Address</Button>
      </Modal>
    </div>
  )
}

export default AddressBook