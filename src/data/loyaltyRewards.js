const loyaltyRewards = [
  {
    id: 'reward-001',
    name: 'Welcome Bonus',
    points: 100,
    description: 'Points awarded on account creation',
    icon: '🎉',
    type: 'bonus',
  },
  {
    id: 'reward-002',
    name: 'First Booking',
    points: 200,
    description: 'Points awarded on first service booking',
    icon: '🏠',
    type: 'booking',
  },
  {
    id: 'reward-003',
    name: 'Service Completed',
    points: 50,
    description: 'Points awarded per completed service',
    icon: '✅',
    type: 'booking',
  },
  {
    id: 'reward-004',
    name: 'Review Posted',
    points: 30,
    description: 'Points awarded for leaving a review',
    icon: '⭐',
    type: 'review',
  },
  {
    id: 'reward-005',
    name: 'Referral Bonus',
    points: 150,
    description: 'Points awarded for each friend referred',
    icon: '👥',
    type: 'referral',
  },
  {
    id: 'reward-006',
    name: 'Monthly Streak',
    points: 100,
    description: 'Points awarded for booking every month',
    icon: '🔥',
    type: 'streak',
  },
]

export const loyaltyTiers = [
  { name: 'Bronze', minPoints: 0, maxPoints: 499, color: '#cd7f32', icon: '🥉', discount: 0 },
  { name: 'Silver', minPoints: 500, maxPoints: 1499, color: '#c0c0c0', icon: '🥈', discount: 5 },
  { name: 'Gold', minPoints: 1500, maxPoints: 2999, color: '#ffd700', icon: '🥇', discount: 10 },
  { name: 'Platinum', minPoints: 3000, maxPoints: Infinity, color: '#e5e4e2', icon: '💎', discount: 15 },
]

export const pointsToRupees = (points) => Math.floor(points / 10)
export const rupeesToPoints = (rupees) => rupees * 10

export default loyaltyRewards