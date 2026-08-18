import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiAward, FiClock, FiBriefcase } from 'react-icons/fi'
import StarRating from '../common/StarRating'
import Button from '../common/Button'
import { getInitials } from '../../utils/helpers'
import ROUTES from '../../constants/routes'

const ProviderCard = ({ provider, selected = false, onSelect, showSelectButton = true }) => {
  const [imgError, setImgError] = useState(false)
  const navigate = useNavigate()

  if (!provider) return null

  return (
    <div
      onClick={() => onSelect && onSelect(provider)}
      style={{
        background: '#fff',
        border: `2px solid ${selected ? 'var(--primary)' : 'var(--gray-200)'}`,
        borderRadius: 'var(--radius-xl)',
        padding: '18px',
        cursor: onSelect ? 'pointer' : 'default',
        transition: 'all 0.2s ease',
        position: 'relative',
        boxShadow: selected ? '0 4px 16px rgba(27,107,147,0.12)' : 'none',
      }}
    >
      {selected && (
        <div style={{ position: 'absolute', top: '12px', right: '12px', color: 'var(--primary)' }}>
          <FiCheckCircle size={20} fill="var(--primary)" color="#fff" />
        </div>
      )}

      <div style={{ display: 'flex', gap: '14px', marginBottom: '14px' }}>
        {!imgError ? (
          <img
            src={provider.avatar} alt={provider.name}
            onError={() => setImgError(true)}
            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
          />
        ) : (
          <div style={{
            width: '56px', height: '56px', borderRadius: '50%',
            background: 'var(--primary)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: '700', fontSize: '1.1rem', flexShrink: 0,
          }}>
            {getInitials(provider.name)}
          </div>
        )}

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <h4 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.98rem' }}>
              {provider.name}
            </h4>
            {provider.isVerified && (
              <FiCheckCircle size={14} color="var(--success)" title="Verified" />
            )}
          </div>
          <StarRating rating={provider.rating} reviewCount={provider.reviewCount} size={12} />
          {provider.isBadged && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              background: 'var(--secondary-light)', color: 'var(--secondary-dark)',
              fontSize: '0.7rem', fontWeight: '700', padding: '2px 8px',
              borderRadius: 'var(--radius-full)', marginTop: '6px',
            }}>
              <FiAward size={11} /> {provider.badgeLabel}
            </span>
          )}
        </div>
      </div>

      <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)', lineHeight: '1.6', margin: '0 0 14px' }}>
        {provider.bio}
      </p>

      <div style={{ display: 'flex', gap: '16px', marginBottom: showSelectButton ? '14px' : 0, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', color: 'var(--gray-500)' }}>
          <FiBriefcase size={13} /> {provider.experience} yrs exp
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', color: 'var(--gray-500)' }}>
          <FiClock size={13} /> {provider.responseTime}
        </span>
        <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>
          {provider.completedJobs}+ jobs done
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        {showSelectButton && (
          <Button
            size="sm"
            variant={selected ? 'primary' : 'outline'}
            fullWidth
            onClick={(e) => { e.stopPropagation(); onSelect && onSelect(provider) }}
          >
            {selected ? 'Selected' : 'Select Pro'}
          </Button>
        )}
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => { e.stopPropagation(); navigate(ROUTES.PROVIDER_PROFILE_PATH(provider.id)) }}
        >
          View Profile
        </Button>
      </div>
    </div>
  )
}

export default ProviderCard