import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const PageBtn = ({ children, active, disabled, onClick }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minWidth: '36px', height: '36px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-md)',
        border: active ? 'none' : '1px solid var(--gray-200)',
        background: active ? 'var(--primary)' : hovered ? 'var(--gray-100)' : '#fff',
        color: active ? '#fff' : disabled ? 'var(--gray-300)' : 'var(--gray-700)',
        fontSize: '0.875rem',
        fontWeight: active ? '600' : '400',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease',
      }}
    >
      {children}
    </button>
  )
}

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null

  const getPageNumbers = () => {
    const pages = []
    const delta = 2

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      pages.push(i)
    }

    if (currentPage - delta > 2) pages.unshift('...')
    if (currentPage + delta < totalPages - 1) pages.push('...')

    pages.unshift(1)
    if (totalPages > 1) pages.push(totalPages)

    return pages
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', gap: '6px',
      padding: '24px 0',
    }}>
      <PageBtn
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <FiChevronLeft size={16} />
      </PageBtn>

      {getPageNumbers().map((page, index) =>
        page === '...' ? (
          <span
            key={`ellipsis-${index}`}
            style={{ color: 'var(--gray-400)', padding: '0 4px' }}
          >
            ...
          </span>
        ) : (
          <PageBtn
            key={page}
            active={currentPage === page}
            onClick={() => onPageChange(page)}
          >
            {page}
          </PageBtn>
        )
      )}

      <PageBtn
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <FiChevronRight size={16} />
      </PageBtn>
    </div>
  )
}

export default Pagination