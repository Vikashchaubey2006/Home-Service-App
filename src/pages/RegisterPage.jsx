import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi'
import Button from '../components/common/Button'
import useAuth from '../hooks/useAuth'
import useToast from '../hooks/useToast'
import { validateEmail, validatePhone, validatePassword } from '../utils/helpers'
import { APP_NAME } from '../constants/appConstants'
import ROUTES from '../constants/routes'

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('customer')

  const { register, loading } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!validateEmail(form.email)) newErrors.email = 'Enter a valid email'
    if (!validatePhone(form.phone)) newErrors.phone = 'Enter a valid 10-digit phone number'
    if (!validatePassword(form.password)) newErrors.password = 'Min 8 chars, 1 uppercase & 1 number'
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const result = await register({ ...form, role })
    if (result.success) {
      toast.success('Account created successfully!')
      navigate(ROUTES.HOME)
    } else {
      toast.error(result.error || 'Registration failed')
    }
  }

  return (
    <div style={{ minHeight: 'calc(100vh - var(--navbar-height))', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', background: 'var(--gray-50)' }}>
      <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', padding: '40px', maxWidth: '440px', width: '100%', boxShadow: 'var(--shadow-lg)' }}>

        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '12px' }}>
            <span style={{ background: 'var(--primary)', color: '#fff', width: '34px', height: '34px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>H</span>
            {APP_NAME}
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', margin: 0 }}>Create Account</h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginTop: '6px' }}>Join thousands of happy customers</p>
        </div>

        {/* Role Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', background: 'var(--gray-100)', borderRadius: 'var(--radius-md)', padding: '4px' }}>
          {['customer', 'provider'].map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                flex: 1, padding: '8px', borderRadius: 'var(--radius-sm)',
                border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                background: role === r ? '#fff' : 'transparent',
                color: role === r ? 'var(--primary)' : 'var(--gray-500)',
                boxShadow: role === r ? 'var(--shadow-sm)' : 'none',
                textTransform: 'capitalize',
              }}
            >
              I'm a {r}
            </button>
          ))}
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

          <div className="form-group">
            <label className="form-label"><FiLock size={13} style={{ marginRight: '4px' }} />Password</label>
            <div style={{ position: 'relative' }}>
              <input
                className={`form-input ${errors.password ? 'error' : ''}`}
                type={showPassword ? 'text' : 'password'}
                name="password" value={form.password} onChange={handleChange}
                placeholder="Min 8 characters"
                style={{ paddingRight: '40px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)' }}
              >
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label className="form-label"><FiLock size={13} style={{ marginRight: '4px' }} />Confirm Password</label>
            <input
              className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
              placeholder="Re-enter password"
            />
            {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
          </div>

          <Button type="submit" fullWidth loading={loading} size="lg" style={{ marginTop: '8px' }}>
            Create Account
          </Button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} style={{ color: 'var(--primary)', fontWeight: '600' }}>Login</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage