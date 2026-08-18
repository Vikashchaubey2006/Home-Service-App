import { useNavigate } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import CompareTable from '../components/comparison/CompareTable'
import Button from '../components/common/Button'
import ROUTES from '../constants/routes'

const ComparisonPage = ({ compareList = [], onClear }) => {
  const navigate = useNavigate()

  if (compareList.length < 2) {
    return (
      <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px', textAlign: 'center' }}>
        <div style={{ padding: '80px 20px' }}>
          <p style={{ fontSize: '3rem', marginBottom: '16px' }}>📊</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-700)', marginBottom: '12px' }}>
            Not Enough Services to Compare
          </h2>
          <p style={{ color: 'var(--gray-400)', marginBottom: '24px' }}>
            Please select at least 2 services to compare.
          </p>
          <Button onClick={() => navigate(ROUTES.SERVICES)}>Browse Services</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
        <Button variant="ghost" size="sm" icon={<FiArrowLeft size={14} />} onClick={() => navigate(ROUTES.SERVICES)}>
          Back
        </Button>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', margin: 0 }}>
            Compare Services
          </h1>
          <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>
            Comparing {compareList.length} services
          </p>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', overflow: 'hidden', marginBottom: '20px' }}>
        <CompareTable services={compareList} />
      </div>

      {onClear && (
        <Button variant="outline" onClick={onClear}>Clear Comparison</Button>
      )}
    </div>
  )
}

export default ComparisonPage