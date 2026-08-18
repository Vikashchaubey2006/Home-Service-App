import { useState } from 'react'
import { FiHeart } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import useWishlist from '../../hooks/useWishlist'
import useToast from '../../hooks/useToast'

const WishlistButton = ({ service, size = 'md' }) => {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const toast = useToast()
  const [animating, setAnimating] = useState(false)

  const wishlisted = isWishlisted(service.id)

  const sizes = {
    sm: { btn: '30px', icon: 14 },
    md: { btn: '36px', icon: 17 },
    lg: { btn: '44px', icon: 20 },
  }

  const s = sizes[size] || sizes.md

  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setAnimating(true)
    toggleWishlist(service)
    toast[wishlisted ? 'info' : 'success'](
      wishlisted ? 'Removed from wishlist' : 'Added to wishlist! ❤️'
    )
    setTimeout(() => setAnimating(false), 300)
  }

  return (
    <button
      onClick={handleClick}
      title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      style={{
        width: s.btn, height: s.btn,
        borderRadius: '50%',
        background: wishlisted ? '#fee2e2' : 'rgba(255,255,255,0.9)',
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: 'var(--shadow-md)',
        transform: animating ? 'scale(1.3)' : 'scale(1)',
        transition: 'all 0.2s ease',
        flexShrink: 0,
      }}
    >
      {wishlisted
        ? <FaHeart size={s.icon} color="var(--error)" />
        : <FiHeart size={s.icon} color="var(--gray-500)" />
      }
    </button>
  )
}

export default WishlistButton