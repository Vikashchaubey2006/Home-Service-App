import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiClock, FiUsers } from 'react-icons/fi'
import StarRating from './StarRating'
import Button from './Button'
import WishlistButton from '../wishlist/WishlistButton'
import { formatPrice, getDiscountPercent } from '../../utils/helpers'
import ROUTES from '../../constants/routes'

const ServiceCard = ({ service, showCompare = false, onCompare, isCompared = false }) => {
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)
  const navigate = useNavigate()

  if (!service) return null

  const discount = getDiscountPercent(service.price, service.discountedPrice)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        boxShadow: hovered ? 'var(--shadow-hover)' : 'var(--shadow-card)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        transition: 'all 0.3s ease',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image */}
      <Link to={ROUTES.SERVICE_DETAIL_PATH(service.id)} style={{ display: 'block', position: 'relative', textDecoration: 'none' }}>
        <div style={{ position: 'relative', paddingTop: '58%', overflow: 'hidden', background: 'var(--gray-100)' }}>
          {!imgError ? (
            <img
              src={service.image}
              alt={service.name}
              onError={() => setImgError(true)}
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%', objectFit: 'cover',
                transform: hovered ? 'scale(1.06)' : 'scale(1)',
                transition: 'transform 0.4s ease',
              }}
            />
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
              🏠
            </div>
          )}
          {service.isPopular && (
            <span style={{
              position: 'absolute', top: '12px', left: '12px',
              background: 'var(--secondary)', color: '#fff',
              fontSize: '0.7rem', fontWeight: '700',
              padding: '3px 10px', borderRadius: 'var(--radius-full)',
              textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>Popular</span>
          )}
          {discount > 0 && (
            <span style={{
              position: 'absolute', top: '12px', right: '52px',
              background: 'var(--success)', color: '#fff',
              fontSize: '0.7rem', fontWeight: '700',
              padding: '3px 10px', borderRadius: 'var(--radius-full)',
            }}>{discount}% OFF</span>
          )}
          {/* Wishlist Button */}
          <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
            <WishlistButton service={service} size="sm" />
          </div>
        </div>
      </Link>

      {/* Content */}
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--primary)', textTransform: 'capitalize', marginBottom: '5px', display: 'block' }}>
          {service.category.replace('_', ' ')}
        </span>

        <Link to={ROUTES.SERVICE_DETAIL_PATH(service.id)} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: '700', color: 'var(--gray-900)', margin: '0 0 8px', lineHeight: '1.3' }}>
            {service.name}
          </h3>
        </Link>

        <div style={{ marginBottom: '10px' }}>
          <StarRating rating={service.rating} reviewCount={service.reviewCount} size={13} />
        </div>

        <div style={{ display: 'flex', gap: '14px', marginBottom: '14px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--gray-500)' }}>
            <FiClock size={13} /> {service.duration}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--gray-500)' }}>
            <FiUsers size={13} /> {service.providersAvailable} pros
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <span style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--gray-900)', fontFamily: 'var(--font-heading)' }}>
              {formatPrice(service.discountedPrice || service.price)}
            </span>
            {service.discountedPrice && service.discountedPrice < service.price && (
              <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)', textDecoration: 'line-through', marginLeft: '6px' }}>
                {formatPrice(service.price)}
              </span>
            )}
          </div>
          <Button size="sm" onClick={() => navigate(ROUTES.SERVICE_DETAIL_PATH(service.id))}>
            Book Now
          </Button>
        </div>

        {/* Compare Checkbox */}
        {showCompare && (
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px', cursor: 'pointer', fontSize: '0.8rem', color: 'var(--gray-500)' }}>
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => onCompare && onCompare(service)}
              style={{ accentColor: 'var(--primary)', width: '14px', height: '14px' }}
            />
            Add to Compare
          </label>
        )}
      </div>
    </div>
  )
}

export default ServiceCard