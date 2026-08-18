import { useState } from 'react'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const PhotoProofGallery = ({ beforePhotos = [], afterPhotos = [] }) => {
  const [lightbox, setLightbox] = useState(null)
  const [activeTab, setActiveTab] = useState('before')

  const photos = activeTab === 'before' ? beforePhotos : afterPhotos
  const allPhotos = [...beforePhotos, ...afterPhotos]

  const openLightbox = (photo, index) => setLightbox({ photo, index })

  const closeLightbox = () => setLightbox(null)

  const prevPhoto = () => {
    if (!lightbox) return
    const newIndex = (lightbox.index - 1 + allPhotos.length) % allPhotos.length
    setLightbox({ photo: allPhotos[newIndex], index: newIndex })
  }

  const nextPhoto = () => {
    if (!lightbox) return
    const newIndex = (lightbox.index + 1) % allPhotos.length
    setLightbox({ photo: allPhotos[newIndex], index: newIndex })
  }

  const mockBefore = [
    'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400',
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400',
  ]
  const mockAfter = [
    'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  ]

  const displayPhotos = activeTab === 'before'
    ? (beforePhotos.length > 0 ? beforePhotos : mockBefore)
    : (afterPhotos.length > 0 ? afterPhotos : mockAfter)

  return (
    <div>
      <div style={{ display: 'flex', gap: '4px', marginBottom: '16px', background: 'var(--gray-100)', borderRadius: 'var(--radius-md)', padding: '4px' }}>
        {['before', 'after'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1, padding: '8px', borderRadius: 'var(--radius-sm)',
              border: 'none', cursor: 'pointer',
              background: activeTab === tab ? '#fff' : 'transparent',
              color: activeTab === tab ? 'var(--primary)' : 'var(--gray-500)',
              fontWeight: activeTab === tab ? '700' : '500', fontSize: '0.875rem',
              boxShadow: activeTab === tab ? 'var(--shadow-sm)' : 'none',
              textTransform: 'capitalize',
            }}
          >
            {tab} Service
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '10px' }}>
        {displayPhotos.map((photo, index) => (
          <div
            key={index}
            onClick={() => openLightbox(photo, index)}
            style={{ paddingTop: '75%', position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', cursor: 'pointer', background: 'var(--gray-100)' }}
          >
            <img
              src={typeof photo === 'string' ? photo : photo.url}
              alt={`${activeTab} ${index + 1}`}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
          </div>
        ))}
      </div>

      {lightbox && (
        <div onClick={closeLightbox} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <button onClick={(e) => { e.stopPropagation(); closeLightbox() }} style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
            <FiX size={18} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prevPhoto() }} style={{ position: 'absolute', left: '16px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
            <FiChevronLeft size={20} />
          </button>
          <img src={typeof lightbox.photo === 'string' ? lightbox.photo : lightbox.photo.url} alt="Preview" style={{ maxWidth: '90vw', maxHeight: '80vh', objectFit: 'contain', borderRadius: 'var(--radius-lg)' }} onClick={(e) => e.stopPropagation()} />
          <button onClick={(e) => { e.stopPropagation(); nextPhoto() }} style={{ position: 'absolute', right: '16px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
            <FiChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}

export default PhotoProofGallery