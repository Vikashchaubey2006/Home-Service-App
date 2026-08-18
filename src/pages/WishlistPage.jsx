import { useNavigate } from 'react-router-dom'
import { FiHeart, FiArrowLeft } from 'react-icons/fi'
import ServiceCard from '../components/common/ServiceCard'
import Button from '../components/common/Button'
import useWishlist from '../hooks/useWishlist'
import ROUTES from '../constants/routes'

const WishlistPage = () => {
  const { wishlist, clearWishlist, wishlistCount } = useWishlist()
  const navigate = useNavigate()

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <FiHeart size={22} color="var(--error)" fill="var(--error)" />
            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', margin: 0 }}>
              My Wishlist
            </h1>
          </div>
          <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>
            {wishlistCount} {wishlistCount === 1 ? 'service' : 'services'} saved
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {wishlistCount > 0 && (
            <Button variant="outline" size="sm" onClick={clearWishlist}>
              Clear All
            </Button>
          )}
          <Button variant="ghost" size="sm" icon={<FiArrowLeft size={14} />} onClick={() => navigate(ROUTES.SERVICES)}>
            Browse Services
          </Button>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <FiHeart size={48} color="var(--gray-200)" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-400)', marginBottom: '12px', fontSize: '1.3rem' }}>
            Your wishlist is empty
          </h2>
          <p style={{ color: 'var(--gray-400)', marginBottom: '24px', fontSize: '0.9rem' }}>
            Save services you're interested in by clicking the heart icon
          </p>
          <Button onClick={() => navigate(ROUTES.SERVICES)}>
            Explore Services
          </Button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {wishlist.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}

export default WishlistPage