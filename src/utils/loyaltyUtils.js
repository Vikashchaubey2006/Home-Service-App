import { loyaltyTiers, pointsToRupees } from '../data/loyaltyRewards'

export const getUserTier = (points) => {
  return loyaltyTiers.find(
    (tier) => points >= tier.minPoints && points <= tier.maxPoints
  ) || loyaltyTiers[0]
}

export const getNextTier = (points) => {
  const currentTierIndex = loyaltyTiers.findIndex(
    (tier) => points >= tier.minPoints && points <= tier.maxPoints
  )
  if (currentTierIndex === loyaltyTiers.length - 1) return null
  return loyaltyTiers[currentTierIndex + 1]
}

export const getProgressToNextTier = (points) => {
  const currentTier = getUserTier(points)
  const nextTier = getNextTier(points)
  if (!nextTier) return 100
  const range = nextTier.minPoints - currentTier.minPoints
  const progress = points - currentTier.minPoints
  return Math.min(Math.round((progress / range) * 100), 100)
}

export const calculatePointsForBooking = (amount) => {
  return Math.floor(amount / 10)
}

export const getDiscountForTier = (tierName) => {
  const tier = loyaltyTiers.find((t) => t.name === tierName)
  return tier ? tier.discount : 0
}

export const formatPoints = (points) => {
  return points.toLocaleString('en-IN')
}

export const getRedeemableAmount = (points) => {
  return pointsToRupees(points)
}