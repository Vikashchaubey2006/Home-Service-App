import { FiX } from 'react-icons/fi'
import { SERVICE_CATEGORIES, PRICE_RANGES, RATING_FILTERS, SORT_OPTIONS } from '../../constants/appConstants'

const FilterSidebar = ({ filters, onFilterChange, onClearAll, isMobile = false, onClose }) => {
  const handleCategoryChange = (categoryId) => {
    onFilterChange({ ...filters, category: filters.category === categoryId ? 'all' : categoryId })
  }

  const handlePriceChange = (priceId) => {
    onFilterChange({ ...filters, priceRange: priceId })
  }

  const handleRatingChange = (rating) => {
    onFilterChange({ ...filters, minRating: filters.minRating === rating ? 0 : rating })
  }

  const handleSortChange = (e) => {
    onFilterChange({ ...filters, sortBy: e.target.value })
  }

  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--gray-200)', padding: '20px',
      position: isMobile ? 'fixed' : 'static',
      ...(isMobile ? { inset: 0, zIndex: 1000, overflowY: 'auto', borderRadius: 0 } : {}),
    }}>
      {isMobile && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700' }}>Filters</h3>
          <button onClick={onClose} style={{ background: 'var(--gray-100)', border: 'none', borderRadius: '50%', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <FiX size={18} />
          </button>
        </div>
      )}

      {/* Sort */}
      <div style={{ marginBottom: '24px' }}>
        <h4 style={filterTitle}>Sort By</h4>
        <select className="form-select" value={filters.sortBy} onChange={handleSortChange}>
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Category */}
      <div style={{ marginBottom: '24px' }}>
        <h4 style={filterTitle}>Category</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {SERVICE_CATEGORIES.map((cat) => (
            <label key={cat.id} style={checkLabel}>
              <input
                type="checkbox"
                checked={filters.category === cat.id}
                onChange={() => handleCategoryChange(cat.id)}
                style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }}
              />
              <span>{cat.icon} {cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div style={{ marginBottom: '24px' }}>
        <h4 style={filterTitle}>Price Range</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {PRICE_RANGES.map((range) => (
            <label key={range.id} style={checkLabel}>
              <input
                type="radio"
                name="priceRange"
                checked={filters.priceRange === range.id}
                onChange={() => handlePriceChange(range.id)}
                style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }}
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div style={{ marginBottom: '24px' }}>
        <h4 style={filterTitle}>Minimum Rating</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {RATING_FILTERS.map((r) => (
            <label key={r.value} style={checkLabel}>
              <input
                type="checkbox"
                checked={filters.minRating === r.value}
                onChange={() => handleRatingChange(r.value)}
                style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }}
              />
              <span>⭐ {r.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={onClearAll}
        style={{
          width: '100%', padding: '10px', borderRadius: 'var(--radius-md)',
          border: '1.5px solid var(--gray-200)', background: 'none',
          color: 'var(--gray-600)', fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer',
        }}
      >
        Clear All Filters
      </button>
    </div>
  )
}

const filterTitle = {
  fontSize: '0.85rem', fontWeight: '700', color: 'var(--gray-900)',
  marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.04em',
}

const checkLabel = {
  display: 'flex', alignItems: 'center', gap: '8px',
  fontSize: '0.875rem', color: 'var(--gray-600)', cursor: 'pointer',
}

export default FilterSidebar