import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import Button from '../components/common/Button'
import useAuth from '../hooks/useAuth'
import useToast from '../hooks/useToast'
import { validateEmail } from '../utils/helpers'
import { APP_NAME } from '../constants/appConstants'
import ROUTES from '../constants/routes'

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loginAs, setLoginAs] = useState('customer')

  const { login, loginAsProvider, loading } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from || ROUTES.HOME

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!validateEmail(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const result = loginAs === 'provider'
      ? await loginAsProvider(form.email, form.password)
      : await login(form.email, form.password)

    if (result.success) {
      toast.success('Welcome back!')
      navigate(from)
    } else {
      toast.error(result.error || 'Login failed')
    }
  }

  return (
    <div style={{ minHeight: 'calc(100vh - var(--navbar-height))', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', background: 'var(--gray-50)' }}>
      <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', padding: '40px', maxWidth: '420px', width: '100%', boxShadow: 'var(--shadow-lg)' }}>

        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '12px' }}>
            <span style={{ background: 'var(--primary)', color: '#fff', width: '34px', height: '34px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>H</span>
            {APP_NAME}
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', margin: 0 }}>Welcome Back!</h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginTop: '6px' }}>Login to continue booking services</p>
        </div>

        {/* Role Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', background: 'var(--gray-100)', borderRadius: 'var(--radius-md)', padding: '4px' }}>
          {['customer', 'provider'].map((role) => (
            <button
              key={role}
              onClick={() => setLoginAs(role)}
              style={{
                flex: 1, padding: '8px', borderRadius: 'var(--radius-sm)',
                border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                background: loginAs === role ? '#fff' : 'transparent',
                color: loginAs === role ? 'var(--primary)' : 'var(--gray-500)',
                boxShadow: loginAs === role ? 'var(--shadow-sm)' : 'none',
                textTransform: 'capitalize',
              }}
            >
              {role}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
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
            <label className="form-label"><FiLock size={13} style={{ marginRight: '4px' }} />Password</label>
            <div style={{ position: 'relative' }}>
              <input
                className={`form-input ${errors.password ? 'error' : ''}`}
                type={showPassword ? 'text' : 'password'}
                name="password" value={form.password} onChange={handleChange}
                placeholder="Enter your password"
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

          <Button type="submit" fullWidth loading={loading} size="lg" style={{ marginTop: '8px' }}>
            Login
          </Button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} style={{ color: 'var(--primary)', fontWeight: '600' }}>Register</Link>
        </p>

        <p style={{ textAlign: 'center', marginTop: '8px', fontSize: '0.78rem', color: 'var(--gray-400)' }}>
          Demo: Use any email & password to login
        </p>
      </div>
    </div>
  )
}

export default LoginPage