import { useContext } from 'react'
import CouponContext from '../context/CouponContext'

const useCoupon = () => {
  const context = useContext(CouponContext)
  if (!context) {
    throw new Error('useCoupon must be used within a CouponProvider')
  }
  return context
}

export default useCoupon