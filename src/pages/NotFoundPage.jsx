import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import ROUTES from '../constants/routes'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: 'calc(100vh - var(--navbar-height))',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px', textAlign: 'center',
    }}>
      <div>
        <div style={{ fontSize: '5rem', marginBottom: '16px' }}>🔍</div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '4rem', color: 'var(--gray-900)', margin: '0 0 8px' }}>
          404
        </h1>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-700)', marginBottom: '12px', fontSize: '1.4rem' }}>
          Page Not Found
        </h2>
        <p style={{ color: 'var(--gray-500)', maxWidth: '400px', margin: '0 auto 32px', lineHeight: '1.7' }}>
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Button variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
          <Button onClick={() => navigate(ROUTES.HOME)}>Back to Home</Button>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage