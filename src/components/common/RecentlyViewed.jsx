import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiClock } from 'react-icons/fi'
import { formatPrice } from '../../utils/helpers'
import ROUTES from '../../constants/routes'

const STORAGE_KEY = 'homeserve_recently_viewed'
const MAX_ITEMS = 6

export const addToRecentlyViewed = (service) => {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    const filtered = existing.filter((s) => s.id !== service.id)
    const updated = [service, ...filtered].slice(0, MAX_ITEMS)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // ignore
  }
}

const RecentlyViewed = () => {
  const [items, setItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setItems(saved)
    } catch {
      setItems([])
    }
  }, [])

  if (items.length === 0) return null

  return (
    <div style={{ marginTop: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <FiClock size={18} color="var(--primary)" />
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1.1rem', color: 'var(--gray-900)' }}>
          Recently Viewed
        </h3>
      </div>
      <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
        {items.map((service) => (
          <div
            key={service.id}
            onClick={() => navigate(ROUTES.SERVICE_DETAIL_PATH(service.id))}
            style={{
              flexShrink: 0, width: '160px', background: '#fff',
              borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)',
              overflow: 'hidden', cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            <img
              src={service.image} alt={service.name}
              style={{ width: '100%', height: '90px', objectFit: 'cover' }}
              onError={(e) => { e.target.style.display = 'none' }}
            />
            <div style={{ padding: '10px' }}>
              <p style={{ margin: '0 0 4px', fontSize: '0.8rem', fontWeight: '600', color: 'var(--gray-900)', lineHeight: '1.3' }}>
                {service.name.length > 30 ? service.name.slice(0, 30) + '...' : service.name}
              </p>
              <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)' }}>
                {formatPrice(service.discountedPrice || service.price)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentlyViewed