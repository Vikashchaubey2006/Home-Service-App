import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiX, FiMic } from 'react-icons/fi'
import services from '../../data/services'
import useLanguage from '../../hooks/useLanguage'
import useVoiceSearch from '../../hooks/useVoiceSearch'
import ROUTES from '../../constants/routes'

const SearchBar = ({ variant = 'default', onSearch }) => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { t } = useLanguage()

  const handleVoiceResult = (transcript) => {
    setQuery(transcript)
    handleSearch(transcript)
  }

  const { isListening, startListening, isSupported } = useVoiceSearch(handleVoiceResult)

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = services
        .filter((s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5)
      setSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [query])

  const handleSearch = (searchQuery) => {
    const q = searchQuery || query
    if (!q.trim()) return
    setShowSuggestions(false)
    if (onSearch) {
      onSearch(q)
    } else {
      navigate(`${ROUTES.SERVICES}?search=${encodeURIComponent(q)}`)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
    if (e.key === 'Escape') setShowSuggestions(false)
  }

  const clearQuery = () => {
    setQuery('')
    setSuggestions([])
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center',
        background: focused ? '#fff' : variant === 'hero' ? '#fff' : 'var(--gray-100)',
        border: `1.5px solid ${focused ? 'var(--primary)' : 'transparent'}`,
        borderRadius: 'var(--radius-full)',
        padding: '8px 8px 8px 16px',
        gap: '8px',
        boxShadow: focused ? '0 0 0 3px rgba(27,107,147,0.1)' : variant === 'hero' ? 'var(--shadow-lg)' : 'none',
        transition: 'all 0.2s ease',
      }}>
        <FiSearch size={18} color={focused ? 'var(--primary)' : 'var(--gray-400)'} style={{ flexShrink: 0 }} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false)
            setTimeout(() => setShowSuggestions(false), 200)
          }}
          placeholder={t('searchPlaceholder')}
          style={{
            flex: 1, border: 'none', outline: 'none',
            background: 'transparent', fontSize: '0.95rem',
            color: 'var(--gray-800)', fontFamily: 'var(--font-primary)',
          }}
        />
        {query && (
          <button onClick={clearQuery} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '2px' }}>
            <FiX size={16} color="var(--gray-400)" />
          </button>
        )}
        {isSupported && (
          <button
            onClick={() => startListening('hi-IN')}
            title="Voice Search"
            style={{
              background: isListening ? 'var(--error-light)' : 'none',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center',
              padding: '6px', borderRadius: '50%',
            }}
          >
            <FiMic size={16} color={isListening ? 'var(--error)' : 'var(--gray-400)'} />
          </button>
        )}
        <button
          onClick={() => handleSearch()}
          style={{
            background: 'var(--primary)', border: 'none',
            borderRadius: 'var(--radius-full)',
            padding: '8px 18px', cursor: 'pointer',
            color: '#fff', fontSize: '0.875rem', fontWeight: '600',
            whiteSpace: 'nowrap', flexShrink: 0,
          }}
        >
          Search
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)',
          left: 0, right: 0,
          background: '#fff', borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          border: '1px solid var(--gray-200)',
          zIndex: 500, overflow: 'hidden',
          animation: 'slideDown 0.2s ease',
        }}>
          {suggestions.map((service) => (
            <div
              key={service.id}
              onClick={() => { setQuery(service.name); handleSearch(service.name) }}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid var(--gray-100)', transition: 'background 0.15s' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--gray-50)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <FiSearch size={14} color="var(--gray-400)" style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '500', color: 'var(--gray-800)' }}>{service.name}</p>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-400)', textTransform: 'capitalize' }}>{service.category.replace('_', ' ')}</p>
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary)', flexShrink: 0 }}>
                ₹{service.discountedPrice || service.price}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar