import { useNavigate } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import ServiceCard from '../common/ServiceCard'
import Button from '../common/Button'
import services from '../../data/services'
import ROUTES from '../../constants/routes'
import useLanguage from '../../hooks/useLanguage'

const ServicesGrid = ({
  limit = 6,
  showHeader = true,
  title,
  subtitle,
  bgColor = 'var(--gray-50)',
}) => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  const displayServices = services.slice(0, limit)

  return (
    <section style={{ padding: 'var(--space-20) 0', background: bgColor }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px' }}>

        {showHeader && (
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="section-badge">{t('ourServices')}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '12px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
              {title || 'Services We Offer'}
            </h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto' }}>
              {subtitle || t('ourServicesSubtitle')}
            </p>
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px', marginBottom: '40px',
        }}>
          {displayServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Button
            variant="outline"
            size="lg"
            icon={<FiArrowRight size={18} />}
            iconPosition="right"
            onClick={() => navigate(ROUTES.SERVICES)}
          >
            View All Services
          </Button>
        </div>

      </div>
    </section>
  )
}

export default ServicesGrid