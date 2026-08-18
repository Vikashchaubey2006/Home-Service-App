import { createContext, useState, useCallback, useEffect } from 'react'

const WishlistContext = createContext(null)

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('homeserve_wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('homeserve_wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const addToWishlist = useCallback((service) => {
    setWishlist((prev) => {
      if (prev.find((s) => s.id === service.id)) return prev
      return [...prev, service]
    })
  }, [])

  const removeFromWishlist = useCallback((serviceId) => {
    setWishlist((prev) => prev.filter((s) => s.id !== serviceId))
  }, [])

  const toggleWishlist = useCallback((service) => {
    setWishlist((prev) => {
      const exists = prev.find((s) => s.id === service.id)
      if (exists) return prev.filter((s) => s.id !== service.id)
      return [...prev, service]
    })
  }, [])

  const isWishlisted = useCallback(
    (serviceId) => wishlist.some((s) => s.id === serviceId),
    [wishlist]
  )

  const clearWishlist = useCallback(() => setWishlist([]), [])

  const value = {
    wishlist,
    wishlistCount: wishlist.length,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isWishlisted,
    clearWishlist,
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export default WishlistContext