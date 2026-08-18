import { useState } from 'react'
import { FiMic, FiMicOff, FiX } from 'react-icons/fi'
import useVoiceSearch from '../../hooks/useVoiceSearch'

const voiceLangs = [
  { code: 'hi-IN', label: 'हिंदी' },
  { code: 'en-IN', label: 'English' },
  { code: 'ta-IN', label: 'தமிழ்' },
  { code: 'te-IN', label: 'తెలుగు' },
  { code: 'bn-IN', label: 'বাংলা' },
  { code: 'mr-IN', label: 'मराठी' },
]

const VoiceSearch = ({ onResult, onClose }) => {
  const [selectedLang, setSelectedLang] = useState('hi-IN')

  const { isListening, transcript, isSupported, error, startListening, stopListening, resetTranscript } =
    useVoiceSearch(onResult)

  if (!isSupported) {
    return (
      <div style={{ padding: '32px', textAlign: 'center' }}>
        <FiMicOff size={40} color="var(--gray-300)" />
        <p style={{ color: 'var(--gray-500)', marginTop: '12px', fontSize: '0.9rem' }}>
          Voice search is not supported in your browser. Please use Chrome.
        </p>
      </div>
    )
  }

  return (
    <div style={{ padding: '28px', textAlign: 'center', position: 'relative' }}>
      {onClose && (
        <button onClick={onClose} style={{ position: 'absolute', top: 0, right: 0, background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
          <FiX size={20} color="var(--gray-400)" />
        </button>
      )}

      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '6px' }}>
        Voice Search
      </h3>
      <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem', marginBottom: '20px' }}>
        Select a language and tap the mic to speak
      </p>

      {/* Language Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '28px' }}>
        {voiceLangs.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setSelectedLang(lang.code)}
            style={{
              padding: '5px 14px',
              borderRadius: 'var(--radius-full)',
              border: `1.5px solid ${selectedLang === lang.code ? 'var(--primary)' : 'var(--gray-200)'}`,
              background: selectedLang === lang.code ? 'var(--primary-light)' : '#fff',
              color: selectedLang === lang.code ? 'var(--primary)' : 'var(--gray-600)',
              fontSize: '0.875rem', fontWeight: '500', cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {lang.label}
          </button>
        ))}
      </div>

      {/* Mic Button */}
      <button
        onClick={() => isListening ? stopListening() : startListening(selectedLang)}
        style={{
          width: '80px', height: '80px', borderRadius: '50%',
          border: 'none', cursor: 'pointer',
          background: isListening ? 'var(--error)' : 'var(--primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: isListening
            ? '0 0 0 14px rgba(239,68,68,0.15)'
            : '0 4px 16px rgba(27,107,147,0.35)',
          transition: 'all 0.3s ease',
          animation: isListening ? 'pulse 1.5s ease infinite' : 'none',
        }}
      >
        {isListening ? <FiMicOff size={28} color="#fff" /> : <FiMic size={28} color="#fff" />}
      </button>

      <p style={{ fontSize: '0.9rem', color: isListening ? 'var(--error)' : 'var(--gray-400)', fontWeight: isListening ? '600' : '400', marginBottom: '16px' }}>
        {isListening ? 'Listening...' : 'Tap mic to start'}
      </p>

      {transcript && (
        <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)', padding: '12px 16px', marginBottom: '12px' }}>
          <p style={{ margin: 0, color: 'var(--gray-700)', fontWeight: '500', fontSize: '0.95rem' }}>
            "{transcript}"
          </p>
        </div>
      )}

      {error && (
        <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginBottom: '8px' }}>
          Error: {error}. Please try again.
        </p>
      )}

      {transcript && (
        <button
          onClick={resetTranscript}
          style={{ background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer', fontSize: '0.85rem' }}
        >
          Clear
        </button>
      )}
    </div>
  )
}

export default VoiceSearch