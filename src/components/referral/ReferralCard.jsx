import { useState } from 'react'
import { FiCopy, FiShare2, FiCheck, FiUsers } from 'react-icons/fi'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

const ReferralCard = () => {
  const { user } = useAuth()
  const toast = useToast()
  const [copied, setCopied] = useState(false)

  const referralCode = user ? `HS${user.id.slice(-6).toUpperCase()}` : 'HSREF001'
  const referralLink = `https://homeserve.in/register?ref=${referralCode}`

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode).then(() => {
      setCopied(true)
      toast.success('Referral code copied!')
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join HomeServe!',
        text: `Use my referral code ${referralCode} and get ₹100 off your first booking on HomeServe!`,
        url: referralLink,
      })
    } else {
      navigator.clipboard.writeText(referralLink)
      toast.success('Referral link copied!')
    }
  }

  const stats = [
    { label: 'Friends Referred', value: '3', icon: '👥' },
    { label: 'Points Earned', value: '450 pts', icon: '⭐' },
    { label: 'Friends Saved', value: '₹300', icon: '💰' },
  ]

  return (
    <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #2196a6 100%)', borderRadius: 'var(--radius-2xl)', padding: '28px', color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <FiUsers size={22} color="#fff" />
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.2rem' }}>
          Refer & Earn
        </h3>
      </div>

      <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '20px' }}>
        Invite friends to HomeServe and earn <strong>150 points</strong> for each friend who books a service. Your friend gets <strong>₹100 off</strong> their first booking!
      </p>

      <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-lg)', padding: '14px', marginBottom: '16px' }}>
        <p style={{ margin: '0 0 8px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>YOUR REFERRAL CODE</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '0.1em' }}>{referralCode}</span>
          <button
            onClick={handleCopy}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 'var(--radius-md)', padding: '8px 14px', cursor: 'pointer', color: '#fff', fontWeight: '600', fontSize: '0.82rem' }}
          >
            {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      <button
        onClick={handleShare}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: '#fff', border: 'none', borderRadius: 'var(--radius-md)', padding: '12px', cursor: 'pointer', color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '20px' }}
      >
        <FiShare2 size={16} /> Share Referral Link
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-lg)', padding: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{stat.icon}</div>
            <p style={{ margin: '0 0 2px', fontWeight: '800', fontSize: '1rem' }}>{stat.value}</p>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReferralCard