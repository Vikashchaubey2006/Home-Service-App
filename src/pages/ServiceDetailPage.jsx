import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiClock, FiUsers, FiCheckCircle, FiShield } from 'react-icons/fi'
import Breadcrumb from '../components/common/Breadcrumb'
import StarRating from '../components/common/StarRating'
import Button from '../components/common/Button'
import MaterialCostBreakdown from '../components/services/MaterialCostBreakdown'
import ReviewSection from '../components/services/ReviewSection'
import PriceCalculator from '../components/services/PriceCalculator'
import ProviderCard from '../components/services/ProviderCard'
import NotFoundPage from './NotFoundPage'
import services from '../data/services'
import providers from '../data/providers'
import reviews from '../data/reviews'
import { formatPrice, getDiscountPercent } from '../utils/helpers'
import useBooking from '../hooks/useBooking'
import useAuth from '../hooks/useAuth'
import ROUTES from '../constants/routes'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'cost', label: 'Cost Breakdown' },
  { id: 'providers', label: 'Professionals' },
  { id: 'reviews', label: 'Reviews' },
]

const ServiceDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { setService } = useBooking()
  const { isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [imgError, setImgError] = useState(false)

  const service = services.find((s) => s.id === id)

  if (!service) return <NotFoundPage />

  const discount = getDiscountPercent(service.price, service.discountedPrice)
  const serviceReviews = reviews.filter((r) => r.serviceId === service.id)
  const availableProviders = providers.filter((p) => p.specializations.includes(service.category))

  const handleBookNow = () => {
    setService(service)
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: ROUTES.BOOKING_PATH(service.id) } })
      return
    }
    navigate(ROUTES.BOOKING_PATH(service.id))
  }

  return (
    <div className="container" style={{ paddingTop: '12px', paddingBottom: '60px' }}>
      <Breadcrumb items={[{ label: 'Services', path: ROUTES.SERVICES }, { label: service.name }]} />

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '32px', alignItems: 'flex-start' }} className="hs-detail-layout">

        {/* Left Column */}
        <div>
          {/* Image */}
          <div style={{ borderRadius: 'var(--radius-2xl)', overflow: 'hidden', marginBottom: '20px', position: 'relative', background: 'var(--gray-100)', paddingTop: '50%' }}>
            {!imgError ? (
              <img
                src={service.image} alt={service.name}
                onError={() => setImgError(true)}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem' }}>🏠</div>
            )}
            {discount > 0 && (
              <span style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--success)', color: '#fff', fontSize: '0.8rem', fontWeight: '700', padding: '5px 14px', borderRadius: 'var(--radius-full)' }}>
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Title & Meta */}
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'capitalize' }}>
            {service.category.replace('_', ' ')}
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', margin: '6px 0 12px' }}>
            {service.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <StarRating rating={service.rating} reviewCount={service.reviewCount} size={15} />
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
              <FiClock size={14} /> {service.duration}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
              <FiUsers size={14} /> {service.providersAvailable} pros available
            </span>
          </div>

          <p style={{ color: 'var(--gray-600)', lineHeight: '1.8', fontSize: '0.95rem', marginBottom: '24px' }}>
            {service.description}
          </p>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', borderBottom: '1.5px solid var(--gray-200)', marginBottom: '24px', overflowX: 'auto' }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '10px 18px', background: 'none', border: 'none',
                  borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                  color: activeTab === tab.id ? 'var(--primary)' : 'var(--gray-500)',
                  fontWeight: activeTab === tab.id ? '700' : '500',
                  fontSize: '0.9rem', cursor: 'pointer', whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '14px', fontSize: '1.1rem' }}>What's Included</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {service.features.map((feature, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                    <FiCheckCircle size={16} color="var(--success)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    {feature}
                  </li>
                ))}
              </ul>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '14px', fontSize: '1.1rem' }}>What to Expect</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {service.whatToExpect.map((point, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                    <FiShield size={16} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'cost' && (
            <MaterialCostBreakdown materials={service.materialCostBreakdown} laborCost={service.laborCost} />
          )}

          {activeTab === 'providers' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
              {availableProviders.map((provider) => (
                <ProviderCard key={provider.id} provider={provider} showSelectButton={false} />
              ))}
            </div>
          )}

          {activeTab === 'reviews' && <ReviewSection reviews={serviceReviews} />}
        </div>

        {/* Right Column - Sticky Booking Box */}
        <div className="hs-sticky-box" style={{ position: 'sticky', top: '90px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: '#fff', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-xl)', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '4px' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--gray-900)', fontFamily: 'var(--font-heading)' }}>
                {formatPrice(service.discountedPrice || service.price)}
              </span>
              {service.discountedPrice && service.discountedPrice < service.price && (
                <span style={{ fontSize: '1.05rem', color: 'var(--gray-400)', textDecoration: 'line-through' }}>
                  {formatPrice(service.price)}
                </span>
              )}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '20px' }}>
              Inclusive of all taxes & fees
            </p>
            <Button size="lg" fullWidth onClick={handleBookNow}>
              Book This Service
            </Button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
              {['100% Verified Professionals', 'Transparent Material Cost', '7-Day Service Guarantee'].map((point) => (
                <div key={point} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.8rem', color: 'var(--gray-500)' }}>
                  <FiCheckCircle size={14} color="var(--success)" /> {point}
                </div>
              ))}
            </div>
          </div>

          <PriceCalculator basePrice={service.discountedPrice || service.price} materials={service.materialCostBreakdown} laborCost={service.laborCost} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hs-detail-layout { grid-template-columns: 1fr !important; }
          .hs-sticky-box { position: static !important; }
        }
      `}</style>
    </div>
  )
}

export default ServiceDetailPage