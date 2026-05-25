import { createContext, useContext, useEffect, useState } from 'react'
import api, { setAuthToken } from '../api/api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('lms_user')
    return saved ? JSON.parse(saved) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem('lms_token') || '')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (token) {
      setAuthToken(token)
    }
  }, [token])

  const login = async ({ email, password }) => {
    setLoading(true)
    try {
      const response = await api.post('/auth/login', new URLSearchParams({ username: email, password }), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      })
      setToken(response.data.access_token)
      localStorage.setItem('lms_token', response.data.access_token)
      setAuthToken(response.data.access_token)
      const currentUser = { email, role: response.data.role }
      setUser(currentUser)
      localStorage.setItem('lms_user', JSON.stringify(currentUser))
      return true
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Login failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  const signup = async ({ name, email, password, role }) => {
    setLoading(true)
    try {
      const response = await api.post('/auth/signup', { name, email, password, role })
      setToken(response.data.access_token)
      localStorage.setItem('lms_token', response.data.access_token)
      setAuthToken(response.data.access_token)
      const currentUser = { email, role }
      setUser(currentUser)
      localStorage.setItem('lms_user', JSON.stringify(currentUser))
      return true
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Signup failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setToken('')
    localStorage.removeItem('lms_token')
    localStorage.removeItem('lms_user')
    setAuthToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading, message, setMessage }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
