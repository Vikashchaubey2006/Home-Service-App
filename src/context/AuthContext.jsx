import { createContext, useState, useEffect, useCallback } from 'react'
import { STORAGE_KEYS } from '../constants/appConstants'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER)
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
    } catch {
      localStorage.removeItem(STORAGE_KEYS.USER)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      // Mock login — replace with real API call later
      await new Promise((res) => setTimeout(res, 800))

      if (!email || !password) {
        throw new Error('Email and password are required')
      }

      const mockUser = {
        id: 'usr-001',
        name: 'Rahul Sharma',
        email,
        phone: '9876543210',
        avatar: '',
        role: 'customer',
        addresses: [],
        createdAt: new Date().toISOString(),
      }

      setUser(mockUser)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser))
      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  const loginAsProvider = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      await new Promise((res) => setTimeout(res, 800))

      if (!email || !password) {
        throw new Error('Email and password are required')
      }

      const mockProvider = {
        id: 'pvd-001',
        name: 'Rajesh Kumar',
        email,
        phone: '9876543211',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        role: 'provider',
        specializations: ['cleaning', 'pest_control'],
        isVerified: true,
        createdAt: new Date().toISOString(),
      }

      setUser(mockProvider)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockProvider))
      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  const register = useCallback(async (userData) => {
    setLoading(true)
    setError(null)
    try {
      await new Promise((res) => setTimeout(res, 1000))

      const newUser = {
        id: `usr-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        avatar: '',
        role: userData.role || 'customer',
        addresses: [],
        createdAt: new Date().toISOString(),
      }

      setUser(newUser)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser))
      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setError(null)
    localStorage.removeItem(STORAGE_KEYS.USER)
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
  }, [])

  const updateProfile = useCallback((updatedData) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedData }
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated))
      return updated
    })
  }, [])

  const addAddress = useCallback((address) => {
    setUser((prev) => {
      const updated = {
        ...prev,
        addresses: [
          ...(prev.addresses || []),
          { ...address, id: `addr-${Date.now()}` },
        ],
      }
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated))
      return updated
    })
  }, [])

  const removeAddress = useCallback((addressId) => {
    setUser((prev) => {
      const updated = {
        ...prev,
        addresses: prev.addresses.filter((a) => a.id !== addressId),
      }
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearError = useCallback(() => setError(null), [])

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    isProvider: user?.role === 'provider',
    isCustomer: user?.role === 'customer',
    login,
    loginAsProvider,
    register,
    logout,
    updateProfile,
    addAddress,
    removeAddress,
    clearError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext