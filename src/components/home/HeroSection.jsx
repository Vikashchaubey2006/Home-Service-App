import { useNavigate } from 'react-router-dom'
import { FiStar } from 'react-icons/fi'
import SearchBar from '../common/SearchBar'
import useLanguage from '../../hooks/useLanguage'
import ROUTES from '../../constants/routes'

const stats = [
  { value: '50,000+', label: 'Happy Customers' },
  { value: '1,200+', label: 'Verified Pros' },
  { value: '4.8★', label: 'Average Rating' },
  { value: '25+', label: 'Cities Covered' },
]

const popularTags = ['AC Service', 'Deep Cleaning', 'Electrician', 'Salon at Home']

const HeroSection = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <section style={{
      background: 'linear-gradient(135deg, #0f4c75 0%, #1b6b93 55%, #2196a6 100%)',
      minHeight: '580px',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      padding: '80px 0 60px',
    }}>
      {/* Background circles */}
      <div style={{ position: 'absolute', top: '-120px', right: '-120px', width: '420px', height: '420px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>

          {/* Top Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', padding: '6px 18px', marginBottom: '24px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <FiStar size={14} color="#f59e0b" />
            <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: '600' }}>India's #1 Home Services Platform</span>
          </div>

          {/* Headline */}
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.2rem)', lineHeight: '1.2', marginBottom: '16px' }}>
            {t('heroTitle')}{' '}
            <span style={{ color: '#f5a623' }}>{t('heroSubtitle')}</span>
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '1.08rem', lineHeight: '1.75', marginBottom: '36px', maxWidth: '560px', margin: '0 auto 36px' }}>
            {t('heroDescription')}
          </p>

          {/* Search Bar */}
          <div style={{ marginBottom: '20px' }}>
            <SearchBar variant="hero" />
          </div>

          {/* Popular Tags */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Popular:</span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`${ROUTES.SERVICES}?search=${encodeURIComponent(tag)}`)}
                style={{
                  background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)',
                  borderRadius: 'var(--radius-full)', padding: '5px 14px',
                  color: '#fff', fontSize: '0.82rem', cursor: 'pointer',
                  transition: 'all 0.2s', backdropFilter: 'blur(4px)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px',
            background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-2xl)',
            padding: '24px', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
          }}>
            {stats.map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-heading)', lineHeight: '1' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', marginTop: '5px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default HeroSection