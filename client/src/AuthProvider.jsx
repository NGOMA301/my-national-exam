import React, { createContext, useContext, useEffect, useState } from 'react'
import { authService } from './services/authService'

const AuthContext = createContext(null)

export const useAuth = () => {
  return useContext(AuthContext)
}

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await authService.me()
        setUser(currentUser)
      } catch (err) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  const login = async (username, password) => {
    const loggedInUser = await authService.login(username, password)
    setUser(loggedInUser)
    return { user: loggedInUser }
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  if (loading) {
    return <div className="loading-message">Loading…</div>
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const RequireAuth = ({ children }) => {
  const { user } = useAuth()

  if (!user) {
    const redirect = encodeURIComponent(window.location.pathname + window.location.search)
    window.location = `/login?redirect=${redirect}`
    return null
  }
  return children
}

export default AuthProvider
