import { useNavigate } from 'react-router-dom'
import categories from '../../data/categories'
import ROUTES from '../../constants/routes'
import useLanguage from '../../hooks/useLanguage'

const PopularCategories = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <section style={{ padding: 'var(--space-16) 0', background: '#fff' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span className="section-badge">Categories</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '12px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
            {t('popularCategories')}
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            Explore our wide range of professional home services
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: '16px',
        }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`${ROUTES.SERVICES}?category=${cat.id}`)}
              style={{
                background: cat.color || 'var(--gray-50)',
                border: 'none', borderRadius: 'var(--radius-xl)',
                padding: '24px 16px', cursor: 'pointer',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: '10px',
                transition: 'all 0.3s ease', textAlign: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-hover)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <span style={{ fontSize: '2.2rem', lineHeight: 1 }}>{cat.icon}</span>
              <span style={{ fontWeight: '600', color: 'var(--gray-800)', fontSize: '0.875rem', lineHeight: '1.3' }}>
                {cat.name}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>
                {cat.serviceCount} services
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  )
}

export default PopularCategories