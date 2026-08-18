import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'
import Breadcrumb from '../components/common/Breadcrumb'
import BookingForm from '../components/services/BookingForm'
import AddressForm from '../components/booking/AddressForm'
import OrderSummary from '../components/booking/OrderSummary'
import NotFoundPage from './NotFoundPage'
import services from '../data/services'
import useBooking from '../hooks/useBooking'
import ROUTES from '../constants/routes'

const STEPS = [
  { id: 1, label: 'Schedule' },
  { id: 2, label: 'Address' },
  { id: 3, label: 'Payment' },
]

const BookingPage = () => {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const { setService, setDateTime, setProvider, setAddress, currentBooking } = useBooking()
  const [currentStep, setCurrentStep] = useState(1)

  const service = services.find((s) => s.id === serviceId)

  useEffect(() => {
    if (service) setService(service)
  }, [service])

  if (!service) return <NotFoundPage />

  const handleScheduleDone = ({ date, time, provider }) => {
    setDateTime(date, time)
    setProvider(provider)
    setCurrentStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAddressDone = (address) => {
    setAddress(address)
    navigate(ROUTES.PAYMENT)
  }

  return (
    <div className="container" style={{ paddingTop: '12px', paddingBottom: '60px' }}>
      <Breadcrumb items={[
        { label: 'Services', path: ROUTES.SERVICES },
        { label: service.name, path: ROUTES.SERVICE_DETAIL_PATH(service.id) },
        { label: 'Book' },
      ]} />

      <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', marginBottom: '28px' }}>
        Book — {service.name}
      </h1>

      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '36px' }}>
        {STEPS.map((step, index) => (
          <div key={step.id} style={{ display: 'flex', alignItems: 'center', flex: index < STEPS.length - 1 ? 1 : 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: step.id < currentStep ? 'var(--success)' : step.id === currentStep ? 'var(--primary)' : 'var(--gray-200)',
                color: step.id <= currentStep ? '#fff' : 'var(--gray-500)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: '700', fontSize: '0.9rem', transition: 'all 0.3s',
              }}>
                {step.id < currentStep ? <FiCheckCircle size={17} /> : step.id}
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: step.id === currentStep ? '700' : '500', color: step.id === currentStep ? 'var(--primary)' : 'var(--gray-400)', whiteSpace: 'nowrap' }}>
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div style={{ flex: 1, height: '2px', background: step.id < currentStep ? 'var(--success)' : 'var(--gray-200)', margin: '0 8px', marginBottom: '20px', transition: 'background 0.3s' }} />
            )}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '28px', alignItems: 'flex-start' }} className="hs-booking-layout">
        <div>
          {currentStep === 1 && <BookingForm service={service} onProceed={handleScheduleDone} />}
          {currentStep === 2 && <AddressForm onProceed={handleAddressDone} />}
        </div>
        <div style={{ position: 'sticky', top: '90px' }}>
          <OrderSummary booking={{ ...currentBooking, service }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hs-booking-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default BookingPage