import StarRating from '../common/StarRating'

const mockRatingsData = [
  { month: 'Jan', rating: 4.6, reviews: 18 },
  { month: 'Feb', rating: 4.7, reviews: 22 },
  { month: 'Mar', rating: 4.5, reviews: 15 },
  { month: 'Apr', rating: 4.8, reviews: 28 },
  { month: 'May', rating: 4.9, reviews: 32 },
  { month: 'Jun', rating: 4.8, reviews: 26 },
]

const RatingsChart = () => {
  const maxRating = 5
  const maxHeight = 120

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1rem', color: 'var(--gray-900)' }}>
          Rating Trend
        </h3>
        <StarRating rating={4.7} showNumber size={13} />
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', height: `${maxHeight + 40}px`, padding: '0 8px' }}>
        {mockRatingsData.map((data) => {
          const barHeight = (data.rating / maxRating) * maxHeight
          return (
            <div key={data.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--primary)' }}>{data.rating}</span>
              <div
                style={{
                  width: '100%', height: `${barHeight}px`,
                  background: `linear-gradient(to top, var(--primary), #2196a6)`,
                  borderRadius: '4px 4px 0 0',
                  transition: 'height 0.5s ease',
                  position: 'relative',
                }}
                title={`${data.reviews} reviews`}
              />
              <span style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{data.month}</span>
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: '16px', padding: '10px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-500)' }}>
          Based on {mockRatingsData.reduce((s, d) => s + d.reviews, 0)} reviews in the last 6 months
        </p>
      </div>
    </div>
  )
}

export default RatingsChart