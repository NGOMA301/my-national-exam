import api from '../api'
import { ENABLE_LOCAL_STORAGE } from '../config'
import { isBackendUnavailable } from './network'
import {
  getOfflineUser,
  setOfflineUser,
  setOfflineMode,
  ensureSeedData
} from './localStore'

const OFFLINE_CREDENTIALS = { username: 'admin', password: 'admin123' }

const offlineUser = () => ({
  id: 'offline-admin',
  username: 'admin',
  role: 'admin'
})

export const authService = {
  async me() {
    try {
      const res = await api.get('/auth/me')
      setOfflineMode(false)
      if (res.data.user) {
        setOfflineUser(null)
      }
      return res.data.user
    } catch (error) {
      if (ENABLE_LOCAL_STORAGE && isBackendUnavailable(error)) {
        const stored = getOfflineUser()
        if (stored) {
          setOfflineMode(true)
          return stored
        }
      }
      return null
    }
  },

  async login(username, password) {
    try {
      const res = await api.post('/auth/login', { username, password })
      setOfflineMode(false)
      setOfflineUser(null)
      return res.data.user
    } catch (error) {
      if (
        ENABLE_LOCAL_STORAGE &&
        isBackendUnavailable(error) &&
        username === OFFLINE_CREDENTIALS.username &&
        password === OFFLINE_CREDENTIALS.password
      ) {
        ensureSeedData()
        const user = offlineUser()
        setOfflineUser(user)
        setOfflineMode(true)
        return user
      }
      throw error
    }
  },

  async logout() {
    const stored = getOfflineUser()
    if (stored) {
      setOfflineUser(null)
      setOfflineMode(false)
      return
    }
    try {
      await api.post('/auth/logout')
    } catch (error) {
      if (!(ENABLE_LOCAL_STORAGE && isBackendUnavailable(error))) {
        throw error
      }
    }
    setOfflineUser(null)
    setOfflineMode(false)
  }
}
