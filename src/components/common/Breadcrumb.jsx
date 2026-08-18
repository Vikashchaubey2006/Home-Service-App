import { Link } from 'react-router-dom'
import { FiChevronRight, FiHome } from 'react-icons/fi'

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav style={{
      display: 'flex', alignItems: 'center',
      gap: '6px', padding: '14px 0',
      flexWrap: 'wrap',
    }}>
      <Link
        to="/"
        style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          color: 'var(--gray-500)', fontSize: '0.875rem',
          textDecoration: 'none',
        }}
      >
        <FiHome size={14} />
        <span>Home</span>
      </Link>

      {items.map((item, index) => (
        <div
          key={index}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <FiChevronRight size={14} color="var(--gray-300)" />
          {index === items.length - 1 ? (
            <span style={{
              color: 'var(--gray-900)', fontSize: '0.875rem',
              fontWeight: '600',
            }}>
              {item.label}
            </span>
          ) : (
            <Link
              to={item.path}
              style={{
                color: 'var(--gray-500)', fontSize: '0.875rem',
                textDecoration: 'none',
              }}
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}

export default Breadcrumb