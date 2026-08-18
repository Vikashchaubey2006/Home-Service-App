import { useState } from 'react'
import { FiThumbsUp, FiCheckCircle } from 'react-icons/fi'
import StarRating from '../common/StarRating'
import { timeAgo, calculateAverageRating } from '../../utils/helpers'

const RATING_BREAKDOWN = [5, 4, 3, 2, 1]

const ReviewSection = ({ reviews = [] }) => {
  const [helpfulClicked, setHelpfulClicked] = useState({})
  const [visibleCount, setVisibleCount] = useState(3)

  const avgRating = calculateAverageRating(reviews)
  const total = reviews.length

  const getCountForStar = (star) => reviews.filter((r) => r.rating === star).length
  const getPercentForStar = (star) => total === 0 ? 0 : (getCountForStar(star) / total) * 100

  const toggleHelpful = (id) => {
    setHelpfulClicked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  if (reviews.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>
        No reviews yet. Be the first to review this service!
      </div>
    )
  }

  return (
    <div>
      {/* Rating Summary */}
      <div style={{
        display: 'flex', gap: '40px', flexWrap: 'wrap',
        background: 'var(--gray-50)', borderRadius: 'var(--radius-xl)',
        padding: '24px', marginBottom: '28px',
      }}>
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: '2.6rem', fontWeight: '800', color: 'var(--gray-900)', fontFamily: 'var(--font-heading)', lineHeight: '1' }}>
            {avgRating}
          </div>
          <StarRating rating={Number(avgRating)} showNumber={false} size={16} />
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '6px' }}>{total} reviews</p>
        </div>

        <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '6px', justifyContent: 'center' }}>
          {RATING_BREAKDOWN.map((star) => (
            <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)', width: '40px' }}>{star} star</span>
              <div style={{ flex: 1, height: '6px', background: 'var(--gray-200)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${getPercentForStar(star)}%`, background: 'var(--secondary)', borderRadius: 'var(--radius-full)' }} />
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--gray-400)', width: '24px', textAlign: 'right' }}>{getCountForStar(star)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {reviews.slice(0, visibleCount).map((review) => (
          <div key={review.id} style={{ borderBottom: '1px solid var(--gray-100)', paddingBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '10px' }}>
              <img
                src={review.userAvatar} alt={review.userName}
                style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h4 style={{ margin: 0, fontWeight: '700', fontSize: '0.92rem', color: 'var(--gray-900)' }}>{review.userName}</h4>
                  {review.verified && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.72rem', color: 'var(--success)', fontWeight: '600' }}>
                      <FiCheckCircle size={11} /> Verified
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                  <StarRating rating={review.rating} showNumber={false} size={12} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{timeAgo(review.date)}</span>
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: '1.7' }}>
              {review.comment}
            </p>
            <button
              onClick={() => toggleHelpful(review.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                background: 'none', border: 'none', cursor: 'pointer',
                color: helpfulClicked[review.id] ? 'var(--primary)' : 'var(--gray-400)',
                fontSize: '0.8rem', fontWeight: '500', padding: 0,
              }}
            >
              <FiThumbsUp size={13} fill={helpfulClicked[review.id] ? 'var(--primary)' : 'none'} />
              Helpful ({review.helpful + (helpfulClicked[review.id] ? 1 : 0)})
            </button>
          </div>
        ))}
      </div>

      {visibleCount < reviews.length && (
        <button
          onClick={() => setVisibleCount((v) => v + 3)}
          style={{
            display: 'block', margin: '20px auto 0',
            background: 'none', border: '1.5px solid var(--gray-200)',
            borderRadius: 'var(--radius-md)', padding: '10px 24px',
            cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem',
          }}
        >
          Load More Reviews
        </button>
      )}
    </div>
  )
}

export default ReviewSection