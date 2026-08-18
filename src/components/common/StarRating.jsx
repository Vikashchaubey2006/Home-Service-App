import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

const StarRating = ({
  rating = 0,
  reviewCount,
  size = 14,
  showNumber = true,
  color = '#f59e0b',
}) => {
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5

  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < fullStars) return <FaStar key={i} size={size} color={color} />
    if (i === fullStars && hasHalf) return <FaStarHalfAlt key={i} size={size} color={color} />
    return <FaRegStar key={i} size={size} color={color} />
  })

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1px' }}>
        {stars}
      </div>
      {showNumber && (
        <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-700)' }}>
          {Number(rating).toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  )
}

export default StarRating