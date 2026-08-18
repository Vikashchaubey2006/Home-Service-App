import { useState, useRef } from 'react'
import { FiUpload, FiX, FiCamera } from 'react-icons/fi'
import useToast from '../../hooks/useToast'

const PhotoUpload = ({ label = 'Upload Photos', maxPhotos = 5, onPhotosChange }) => {
  const [photos, setPhotos] = useState([])
  const inputRef = useRef(null)
  const toast = useToast()

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    if (photos.length + files.length > maxPhotos) {
      toast.warning(`Maximum ${maxPhotos} photos allowed`)
      return
    }

    const newPhotos = files.map((file) => ({
      id: `photo-${Date.now()}-${Math.random()}`,
      url: URL.createObjectURL(file),
      name: file.name,
      file,
    }))

    const updated = [...photos, ...newPhotos]
    setPhotos(updated)
    onPhotosChange && onPhotosChange(updated)
  }

  const removePhoto = (id) => {
    const updated = photos.filter((p) => p.id !== id)
    setPhotos(updated)
    onPhotosChange && onPhotosChange(updated)
  }

  return (
    <div>
      <p style={{ fontWeight: '600', fontSize: '0.875rem', color: 'var(--gray-700)', marginBottom: '10px' }}>{label}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '10px' }}>
        {photos.map((photo) => (
          <div key={photo.id} style={{ position: 'relative', paddingTop: '100%', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'var(--gray-100)' }}>
            <img src={photo.url} alt={photo.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <button
              onClick={() => removePhoto(photo.id)}
              style={{ position: 'absolute', top: '4px', right: '4px', width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}
            >
              <FiX size={12} />
            </button>
          </div>
        ))}

        {photos.length < maxPhotos && (
          <button
            onClick={() => inputRef.current?.click()}
            style={{ paddingTop: '100%', position: 'relative', borderRadius: 'var(--radius-md)', border: '2px dashed var(--gray-300)', background: 'var(--gray-50)', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--gray-300)'}
          >
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <FiCamera size={20} color="var(--gray-400)" />
              <span style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>Add Photo</span>
            </div>
          </button>
        )}
      </div>

      <input ref={inputRef} type="file" accept="image/*" multiple onChange={handleFileChange} style={{ display: 'none' }} />

      <p style={{ margin: '8px 0 0', fontSize: '0.75rem', color: 'var(--gray-400)' }}>
        {photos.length}/{maxPhotos} photos uploaded
      </p>
    </div>
  )
}

export default PhotoUpload