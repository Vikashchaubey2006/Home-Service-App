import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'
import Button from '../components/common/Button'
import OrderSummary from '../components/booking/OrderSummary'
import Breadcrumb from '../components/common/Breadcrumb'
import useBooking from '../hooks/useBooking'
import useToast from '../hooks/useToast'
import { PAYMENT_METHODS } from '../constants/appConstants'
import ROUTES from '../constants/routes'

const PaymentPage = () => {
  const [selectedMethod, setSelectedMethod] = useState('upi')
  const [processing, setProcessing] = useState(false)
  const { currentBooking, setPaymentMethod, confirmBooking } = useBooking()
  const toast = useToast()
  const navigate = useNavigate()

  if (!currentBooking?.service) {
    navigate(ROUTES.HOME)
    return null
  }

  const handleConfirm = async () => {
    setPaymentMethod(selectedMethod)
    setProcessing(true)
    const result = await confirmBooking()
    setProcessing(false)
    if (result.success) {
      navigate(ROUTES.ORDER_CONFIRMATION)
    } else {
      toast.error('Payment failed. Please try again.')
    }
  }

  return (
    <div className="container" style={{ paddingTop: '12px', paddingBottom: '60px' }}>
      <Breadcrumb items={[{ label: 'Services', path: ROUTES.SERVICES }, { label: 'Payment' }]} />

      <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', marginBottom: '28px' }}>
        Complete Payment
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '28px', alignItems: 'flex-start' }} className="hs-payment-layout">

        {/* Payment Methods */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '24px' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1.1rem', color: 'var(--gray-900)' }}>
            Select Payment Method
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '14px 16px', borderRadius: 'var(--radius-lg)',
                  border: `1.5px solid ${selectedMethod === method.id ? 'var(--primary)' : 'var(--gray-200)'}`,
                  background: selectedMethod === method.id ? 'var(--primary-light)' : '#fff',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                <input
                  type="radio" name="paymentMethod" value={method.id}
                  checked={selectedMethod === method.id}
                  onChange={() => setSelectedMethod(method.id)}
                  style={{ accentColor: 'var(--primary)', width: '17px', height: '17px' }}
                />
                <span style={{ fontSize: '1.2rem' }}>{method.icon}</span>
                <span style={{ fontWeight: '600', color: 'var(--gray-800)', fontSize: '0.9rem', flex: 1 }}>
                  {method.label}
                </span>
                {selectedMethod === method.id && <FiCheck size={16} color="var(--primary)" />}
              </label>
            ))}
          </div>

          {/* UPI Input */}
          {selectedMethod === 'upi' && (
            <div className="form-group">
              <label className="form-label">UPI ID</label>
              <input className="form-input" placeholder="yourname@upi" />
            </div>
          )}

          {/* Card Input */}
          {selectedMethod === 'card' && (
            <div>
              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input className="form-input" placeholder="1234 5678 9012 3456" maxLength={19} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Expiry</label>
                  <input className="form-input" placeholder="MM/YY" maxLength={5} />
                </div>
                <div className="form-group">
                  <label className="form-label">CVV</label>
                  <input className="form-input" placeholder="123" maxLength={3} type="password" />
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', background: 'var(--success-light)', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--success)', fontWeight: '500' }}>
              🔒 Your payment is 100% secure and encrypted
            </span>
          </div>

          <Button size="lg" fullWidth loading={processing} onClick={handleConfirm}>
            {processing ? 'Processing...' : 'Confirm & Pay'}
          </Button>
        </div>

        {/* Order Summary */}
        <div style={{ position: 'sticky', top: '90px' }}>
          <OrderSummary booking={currentBooking} showPaymentMethod={false} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hs-payment-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default PaymentPage