import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiFilter } from 'react-icons/fi'
import ServiceCard from '../components/common/ServiceCard'
import FilterSidebar from '../components/services/FilterSidebar'
import SearchBar from '../components/common/SearchBar'
import Pagination from '../components/common/Pagination'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import services from '../data/services'
import { PRICE_RANGES } from '../constants/appConstants'
import {
  filterByCategory,
  filterByPrice,
  filterByRating,
  filterBySearch,
  sortItems,
} from '../utils/helpers'

const ITEMS_PER_PAGE = 9

const ServicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    priceRange: 'all',
    minRating: 0,
    sortBy: 'popular',
  })

  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    const category = searchParams.get('category')
    if (category) {
      setFilters((prev) => ({ ...prev, category }))
    }
  }, [searchParams])

  const filteredServices = useMemo(() => {
    let result = [...services]

    result = filterBySearch(result, searchQuery, ['name', 'category', 'shortDescription'])
    result = filterByCategory(result, filters.category)

    const priceRange = PRICE_RANGES.find((r) => r.id === filters.priceRange)
    if (priceRange && priceRange.id !== 'all') {
      result = filterByPrice(result, priceRange.min, priceRange.max)
    }

    result = filterByRating(result, filters.minRating)
    result = sortItems(result, filters.sortBy)

    return result
  }, [filters, searchQuery])

  const totalPages = Math.ceil(filteredServices.length / ITEMS_PER_PAGE)
  const paginatedServices = filteredServices.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    setCurrentPage(1)
    if (newFilters.category !== 'all') {
      setSearchParams({ category: newFilters.category })
    } else {
      setSearchParams({})
    }
  }

  const handleClearAll = () => {
    setFilters({ category: 'all', priceRange: 'all', minRating: 0, sortBy: 'popular' })
    setSearchParams({})
    setCurrentPage(1)
  }

  return (
    <div className="container" style={{ paddingTop: '12px', paddingBottom: '60px' }}>
      <Breadcrumb items={[{ label: 'Services' }]} />

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '16px', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
          {searchQuery ? `Results for "${searchQuery}"` : 'All Services'}
        </h1>
        <SearchBar />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '28px', alignItems: 'flex-start' }} className="hs-services-layout">
        {/* Desktop Sidebar */}
        <div className="hs-desktop-filter">
          <FilterSidebar filters={filters} onFilterChange={handleFilterChange} onClearAll={handleClearAll} />
        </div>

        <div>
          {/* Mobile Filter Button + Result count */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <p style={{ margin: 0, color: 'var(--gray-500)', fontSize: '0.9rem' }}>
              {filteredServices.length} services found
            </p>
            <Button
              variant="outline" size="sm"
              className="hs-mobile-filter-btn"
              icon={<FiFilter size={14} />}
              onClick={() => setMobileFilterOpen(true)}
              style={{ display: 'none' }}
            >
              Filters
            </Button>
          </div>

          {paginatedServices.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {paginatedServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--gray-400)' }}>
              <p style={{ fontSize: '1rem', marginBottom: '12px' }}>No services found matching your filters.</p>
              <Button variant="outline" onClick={handleClearAll}>Clear Filters</Button>
            </div>
          )}

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAll}
          isMobile
          onClose={() => setMobileFilterOpen(false)}
        />
      )}

      <style>{`
        @media (max-width: 900px) {
          .hs-services-layout { grid-template-columns: 1fr !important; }
          .hs-desktop-filter { display: none !important; }
          .hs-mobile-filter-btn { display: flex !important; }
        }
      `}</style>
    </div>
  )
}

export default ServicesPage