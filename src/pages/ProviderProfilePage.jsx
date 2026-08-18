import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiAward, FiBriefcase, FiClock, FiRepeat, FiMessageSquare } from 'react-icons/fi'
import StarRating from '../components/common/StarRating'
import Button from '../components/common/Button'
import ReviewSection from '../components/services/ReviewSection'
import NotFoundPage from './NotFoundPage'
import providers from '../data/providers'
import reviews from '../data/reviews'
import services from '../data/services'
import { getInitials } from '../utils/helpers'
import ROUTES from '../constants/routes'
import useBooking from '../hooks/useBooking'

const ProviderProfilePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)
  const [activeTab, setActiveTab] = useState('about')
  const { setProvider } = useBooking()

  const provider = providers.find((p) => p.id === id)
  if (!provider) return <NotFoundPage />

  const providerReviews = reviews.filter((r) => r.providerId === provider.id)
  const providerServices = services.filter((s) => provider.specializations.includes(s.category))

  const handleBookWithProvider = () => {
    setProvider(provider)
    navigate(ROUTES.SERVICES)
  }

  const TABS = [
    { id: 'about', label: 'About' },
    { id: 'services', label: `Services (${providerServices.length})` },
    { id: 'reviews', label: `Reviews (${providerReviews.length})` },
  ]

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px', maxWidth: '800px' }}>

      {/* Profile Card */}
      <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--gray-200)', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #2196a6 100%)', padding: '32px 24px 60px' }} />
        <div style={{ padding: '0 24px 24px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ marginTop: '-40px' }}>
              {!imgError ? (
                <img
                  src={provider.avatar} alt={provider.name}
                  onError={() => setImgError(true)}
                  style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #fff', boxShadow: 'var(--shadow-md)' }}
                />
              ) : (
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', fontWeight: '700', border: '4px solid #fff' }}>
                  {getInitials(provider.name)}
                </div>
              )}
            </div>
            <Button onClick={handleBookWithProvider}>
              Book with {provider.name.split(' ')[0]}
            </Button>
          </div>

          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: '1.4rem', margin: 0 }}>
                {provider.name}
              </h1>
              {provider.isVerified && <FiCheckCircle size={18} color="var(--success)" title="Verified" />}
              {provider.isBadged && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'var(--secondary-light)', color: 'var(--secondary-dark)', fontSize: '0.72rem', fontWeight: '700', padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>
                  <FiAward size={11} /> {provider.badgeLabel}
                </span>
              )}
            </div>
            <StarRating rating={provider.rating} reviewCount={provider.reviewCount} size={14} />
          </div>

          {/* Quick Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginTop: '20px' }}>
            {[
              { icon: FiBriefcase, label: 'Experience', value: `${provider.experience} years` },
              { icon: FiClock, label: 'Response Time', value: provider.responseTime },
              { icon: FiRepeat, label: 'Jobs Done', value: `${provider.completedJobs}+` },
              { icon: FiRepeat, label: 'Repeat Customers', value: provider.repeatCustomers },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)', padding: '12px', textAlign: 'center' }}>
                <Icon size={16} color="var(--primary)" style={{ marginBottom: '6px' }} />
                <p style={{ margin: 0, fontSize: '1rem', fontWeight: '800', color: 'var(--gray-900)' }}>{value}</p>
                <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--gray-400)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', borderBottom: '1.5px solid var(--gray-200)', marginBottom: '24px' }}>
        {TABS.map(({ id: tabId, label }) => (
          <button
            key={tabId}
            onClick={() => setActiveTab(tabId)}
            style={{
              padding: '10px 18px', background: 'none', border: 'none',
              borderBottom: activeTab === tabId ? '2px solid var(--primary)' : '2px solid transparent',
              color: activeTab === tabId ? 'var(--primary)' : 'var(--gray-500)',
              fontWeight: activeTab === tabId ? '700' : '500',
              fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* About Tab */}
      {activeTab === 'about' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '12px', fontSize: '1rem' }}>About</h3>
            <p style={{ color: 'var(--gray-600)', lineHeight: '1.8', margin: 0 }}>{provider.bio}</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '12px', fontSize: '1rem' }}>Languages</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {provider.languages.map((lang) => (
                <span key={lang} style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '5px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: '600' }}>
                  {lang}
                </span>
              ))}
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '12px', fontSize: '1rem' }}>Specializations</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {provider.specializations.map((spec) => (
                <span key={spec} style={{ background: 'var(--gray-100)', color: 'var(--gray-700)', padding: '5px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: '600', textTransform: 'capitalize' }}>
                  {spec.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Services Tab */}
      {activeTab === 'services' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {providerServices.length === 0 ? (
            <p style={{ color: 'var(--gray-400)', textAlign: 'center', padding: '32px' }}>No services found.</p>
          ) : (
            providerServices.map((service) => (
              <div
                key={service.id}
                style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '16px', display: 'flex', gap: '14px', alignItems: 'center', cursor: 'pointer' }}
                onClick={() => navigate(ROUTES.SERVICE_DETAIL_PATH(service.id))}
              >
                <img src={service.image} alt={service.name} style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }} onError={(e) => { e.target.style.display = 'none' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 4px', fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '0.95rem', color: 'var(--gray-900)' }}>{service.name}</h4>
                  <StarRating rating={service.rating} reviewCount={service.reviewCount} size={12} />
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ margin: 0, fontWeight: '800', color: 'var(--primary)', fontSize: '1rem' }}>₹{service.discountedPrice || service.price}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'reviews' && <ReviewSection reviews={providerReviews} />}
    </div>
  )
}

export default ProviderProfilePage