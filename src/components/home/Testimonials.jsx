import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import StarRating from '../common/StarRating'
import reviews from '../../data/reviews'

const Testimonials = () => {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a === 0 ? reviews.length - 1 : a - 1))
  const next = () => setActive((a) => (a === reviews.length - 1 ? 0 : a + 1))

  return (
    <section style={{ padding: 'var(--space-20) 0', background: '#fff' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span className="section-badge">Testimonials</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '12px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
            What Our Customers Say
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            Real reviews from verified customers across India
          </p>
        </div>

        {/* Featured Review */}
        <div style={{
          maxWidth: '680px', margin: '0 auto 48px',
          background: 'var(--primary-light)',
          borderRadius: 'var(--radius-2xl)', padding: '40px',
          textAlign: 'center', position: 'relative',
          border: '1px solid rgba(27,107,147,0.15)',
          animation: 'fadeIn 0.3s ease',
        }}>
          <div style={{ fontSize: '3.5rem', color: 'var(--primary)', opacity: 0.3, lineHeight: 1, marginBottom: '12px' }}>"</div>
          <p style={{ fontSize: '1.05rem', color: 'var(--gray-700)', lineHeight: '1.85', marginBottom: '24px', fontStyle: 'italic' }}>
            {reviews[active].comment}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <img
              src={reviews[active].userAvatar}
              alt={reviews[active].userName}
              style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary)' }}
              onError={(e) => { e.target.style.display = 'none' }}
            />
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: 0, fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.95rem' }}>
                {reviews[active].userName}
              </p>
              <StarRating rating={reviews[active].rating} size={13} showNumber={false} />
            </div>
          </div>

          {/* Navigation Dots + Arrows */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '24px' }}>
            <button
              onClick={prev}
              style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#fff', border: '1px solid var(--gray-200)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-600)' }}
            >
              <FiChevronLeft size={15} />
            </button>
            <div style={{ display: 'flex', gap: '6px' }}>
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    width: i === active ? '22px' : '8px', height: '8px',
                    borderRadius: 'var(--radius-full)',
                    background: i === active ? 'var(--primary)' : 'var(--gray-300)',
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.3s ease', padding: 0,
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#fff', border: '1px solid var(--gray-200)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-600)' }}
            >
              <FiChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Mini Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {reviews.slice(0, 3).map((review) => (
            <div
              key={review.id}
              style={{
                background: 'var(--gray-50)', borderRadius: 'var(--radius-xl)',
                padding: '20px', border: '1px solid var(--gray-200)',
                transition: 'box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <img
                  src={review.userAvatar} alt={review.userName}
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: '600', fontSize: '0.9rem', color: 'var(--gray-900)' }}>
                    {review.userName}
                  </p>
                  <StarRating rating={review.rating} size={12} showNumber={false} />
                </div>
                {review.verified && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--success)', fontWeight: '600', background: 'var(--success-light)', padding: '2px 8px', borderRadius: 'var(--radius-full)', flexShrink: 0 }}>
                    ✓ Verified
                  </span>
                )}
              </div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--gray-600)', lineHeight: '1.65' }}>
                {review.comment.length > 120 ? review.comment.slice(0, 120) + '...' : review.comment}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials