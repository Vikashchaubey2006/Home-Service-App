import { useState } from 'react'
import { FiUser, FiMail, FiPhone, FiSave } from 'react-icons/fi'
import Button from '../common/Button'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'
import { validateEmail, validatePhone, getInitials } from '../../utils/helpers'

const ProfileForm = () => {
  const { user, updateProfile } = useAuth()
  const toast = useToast()

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!validateEmail(form.email)) newErrors.email = 'Enter a valid email'
    if (!validatePhone(form.phone)) newErrors.phone = 'Enter a valid 10-digit phone number'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSaving(true)
    await new Promise((res) => setTimeout(res, 600))
    updateProfile(form)
    setSaving(false)
    toast.success('Profile updated successfully')
  }

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '24px' }}>
      {/* Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: 'var(--primary)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem', fontWeight: '700', overflow: 'hidden', flexShrink: 0,
        }}>
          {user?.avatar
            ? <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : getInitials(user?.name)
          }
        </div>
        <div>
          <h3 style={{ margin: '0 0 4px', fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)' }}>
            {user?.name}
          </h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--gray-400)' }}>
            Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label"><FiUser size={13} style={{ marginRight: '4px' }} />Full Name</label>
          <input
            className={`form-input ${errors.name ? 'error' : ''}`}
            name="name" value={form.name} onChange={handleChange}
            placeholder="Enter your full name"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label"><FiMail size={13} style={{ marginRight: '4px' }} />Email Address</label>
          <input
            className={`form-input ${errors.email ? 'error' : ''}`}
            type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="you@example.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label"><FiPhone size={13} style={{ marginRight: '4px' }} />Phone Number</label>
          <input
            className={`form-input ${errors.phone ? 'error' : ''}`}
            type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="10-digit mobile number" maxLength={10}
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <Button type="submit" loading={saving} icon={<FiSave size={15} />}>
          Save Changes
        </Button>
      </form>
    </div>
  )
}

export default ProfileForm