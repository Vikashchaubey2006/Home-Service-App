import { useState } from 'react'
import { FiMapPin, FiHome, FiBriefcase, FiPlus } from 'react-icons/fi'
import Button from '../common/Button'
import useAuth from '../../hooks/useAuth'
import { ADDRESS_TYPES } from '../../constants/appConstants'

const AddressForm = ({ onProceed }) => {
  const { user, addAddress } = useAuth()
  const savedAddresses = user?.addresses || []

  const [selectedAddressId, setSelectedAddressId] = useState(savedAddresses[0]?.id || null)
  const [showNewForm, setShowNewForm] = useState(savedAddresses.length === 0)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    type: 'home',
    line1: '',
    line2: '',
    city: '',
    pincode: '',
    landmark: '',
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleAddNew = () => {
    if (!form.line1 || !form.city || !form.pincode) {
      setError('Please fill in all required fields')
      return
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      setError('Please enter a valid 6-digit pincode')
      return
    }
    setError('')
    const newAddress = { ...form }
    addAddress(newAddress)
    setShowNewForm(false)
    setForm({ type: 'home', line1: '', line2: '', city: '', pincode: '', landmark: '' })
  }

  const handleSubmit = () => {
    let addressToUse = null

    if (showNewForm) {
      if (!form.line1 || !form.city || !form.pincode) {
        setError('Please fill in all required fields')
        return
      }
      if (!/^\d{6}$/.test(form.pincode)) {
        setError('Please enter a valid 6-digit pincode')
        return
      }
      addressToUse = { ...form, id: `addr-temp-${Date.now()}` }
    } else {
      addressToUse = savedAddresses.find((a) => a.id === selectedAddressId)
      if (!addressToUse) {
        setError('Please select or add an address')
        return
      }
    }

    setError('')
    onProceed(addressToUse)
  }

  const getTypeIcon = (type) => {
    if (type === 'home') return <FiHome size={14} />
    if (type === 'work') return <FiBriefcase size={14} />
    return <FiMapPin size={14} />
  }

  return (
    <div>
      {/* Saved Addresses */}
      {savedAddresses.length > 0 && !showNewForm && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
          {savedAddresses.map((addr) => (
            <label
              key={addr.id}
              style={{
                display: 'flex', gap: '12px', alignItems: 'flex-start',
                border: `1.5px solid ${selectedAddressId === addr.id ? 'var(--primary)' : 'var(--gray-200)'}`,
                borderRadius: 'var(--radius-lg)', padding: '14px', cursor: 'pointer',
                background: selectedAddressId === addr.id ? 'var(--primary-light)' : '#fff',
                transition: 'all 0.2s',
              }}
            >
              <input
                type="radio"
                name="savedAddress"
                checked={selectedAddressId === addr.id}
                onChange={() => setSelectedAddressId(addr.id)}
                style={{ accentColor: 'var(--primary)', marginTop: '3px', width: '16px', height: '16px' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  {getTypeIcon(addr.type)}
                  <span style={{ fontWeight: '700', fontSize: '0.875rem', color: 'var(--gray-900)', textTransform: 'capitalize' }}>
                    {addr.type}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--gray-600)', lineHeight: '1.6' }}>
                  {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}, {addr.city} - {addr.pincode}
                  {addr.landmark && <><br />Landmark: {addr.landmark}</>}
                </p>
              </div>
            </label>
          ))}

          <button
            onClick={() => setShowNewForm(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              border: '1.5px dashed var(--gray-300)', borderRadius: 'var(--radius-lg)',
              padding: '12px', background: 'none', cursor: 'pointer',
              color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem',
              justifyContent: 'center',
            }}
          >
            <FiPlus size={15} /> Add New Address
          </button>
        </div>
      )}

      {/* New Address Form */}
      {showNewForm && (
        <div>
          {/* Address Type */}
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

          {savedAddresses.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setShowNewForm(false)}>
              ← Use Saved Address
            </Button>
          )}

          <div style={{ marginTop: '8px' }}>
            <Button variant="outline" size="sm" onClick={handleAddNew}>
              Save This Address
            </Button>
          </div>
        </div>
      )}

      {error && (
        <p style={{ color: 'var(--error)', fontSize: '0.875rem', margin: '12px 0 0' }}>{error}</p>
      )}

      <div style={{ marginTop: '20px' }}>
        <Button size="lg" fullWidth onClick={handleSubmit}>
          Continue to Payment
        </Button>
      </div>
    </div>
  )
}

export default AddressForm