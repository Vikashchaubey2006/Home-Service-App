import { createContext, useState, useCallback } from 'react'
import coupons from '../data/coupons'

const CouponContext = createContext(null)

export const CouponProvider = ({ children }) => {
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const applyCoupon = useCallback((code, orderAmount) => {
    setError('')
    setSuccess('')

    const coupon = coupons.find(
      (c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive
    )

    if (!coupon) {
      setError('Invalid coupon code. Please try again.')
      return { success: false }
    }

    if (orderAmount < coupon.minOrderAmount) {
      setError(`Minimum order amount of ₹${coupon.minOrderAmount} required for this coupon.`)
      return { success: false }
    }

    setAppliedCoupon(coupon)
    setSuccess(`Coupon applied! ${coupon.description}`)
    return { success: true, coupon }
  }, [])

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null)
    setError('')
    setSuccess('')
  }, [])

  const calculateDiscount = useCallback((orderAmount) => {
    if (!appliedCoupon) return 0

    if (appliedCoupon.discountType === 'percentage') {
      const discount = (orderAmount * appliedCoupon.discountValue) / 100
      return Math.min(discount, appliedCoupon.maxDiscount)
    }

    return Math.min(appliedCoupon.discountValue, appliedCoupon.maxDiscount)
  }, [appliedCoupon])

  const clearCoupon = useCallback(() => {
    setAppliedCoupon(null)
    setError('')
    setSuccess('')
  }, [])

  const value = {
    appliedCoupon,
    error,
    success,
    applyCoupon,
    removeCoupon,
    calculateDiscount,
    clearCoupon,
  }

  return (
    <CouponContext.Provider value={value}>
      {children}
    </CouponContext.Provider>
  )
}

export default CouponContext