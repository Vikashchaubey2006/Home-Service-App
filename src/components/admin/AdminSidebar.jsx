import { Link, useLocation } from 'react-router-dom'
import { FiGrid, FiList, FiUsers, FiCalendar, FiHome } from 'react-icons/fi'
import ROUTES from '../../constants/routes'

const links = [
  { path: ROUTES.ADMIN_DASHBOARD, label: 'Overview', icon: FiGrid },
  { path: ROUTES.ADMIN_SERVICES, label: 'Services', icon: FiList },
  { path: ROUTES.ADMIN_PROVIDERS, label: 'Providers', icon: FiUsers },
  { path: ROUTES.ADMIN_BOOKINGS, label: 'Bookings', icon: FiCalendar },
  { path: ROUTES.HOME, label: 'Back to Site', icon: FiHome },
]

const AdminSidebar = () => {
  const location = useLocation()

  return (
    <div style={{ width: '220px', background: 'var(--gray-900)', minHeight: 'calc(100vh - var(--navbar-height))', padding: '24px 0', flexShrink: 0 }}>
      <div style={{ padding: '0 16px', marginBottom: '24px' }}>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
          Admin Panel
        </p>
      </div>
      {links.map(({ path, label, icon: Icon }) => {
        const active = location.pathname === path
        return (
          <Link
            key={path}
            to={path}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '11px 16px', textDecoration: 'none',
              background: active ? 'rgba(27,107,147,0.3)' : 'transparent',
              color: active ? '#fff' : 'var(--gray-400)',
              fontSize: '0.875rem', fontWeight: active ? '700' : '400',
              borderLeft: active ? '3px solid var(--primary)' : '3px solid transparent',
              transition: 'all 0.2s',
            }}
          >
            <Icon size={16} /> {label}
          </Link>
        )
      })}
    </div>
  )
}

export default AdminSidebar