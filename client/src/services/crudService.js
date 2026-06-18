import api from '../api'
import { ENABLE_LOCAL_STORAGE } from '../config'
import { isBackendUnavailable } from './network'
import {
  getCollection,
  setCollection,
  generateId,
  setOfflineMode,
  ensureSeedData,
  listReservationsPopulated,
  populateReservation,
  buildReportRows,
  STORAGE_KEYS
} from './localStore'

const useLocalFallback = (error) =>
  ENABLE_LOCAL_STORAGE && isBackendUnavailable(error)

const markOffline = () => {
  setOfflineMode(true)
}

const markOnline = () => {
  setOfflineMode(false)
}

const fallbackList = (storageKey) => {
  markOffline()
  const items = getCollection(storageKey)
  if (items.length === 0) {
    ensureSeedData()
    return getCollection(storageKey)
  }
  return items
}

const createCrudService = (endpoint, storageKey) => ({
  async list() {
    try {
      const res = await api.get(endpoint)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        setCollection(storageKey, res.data)
      }
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        return fallbackList(storageKey)
      }
      throw error
    }
  },

  async create(data) {
    try {
      const res = await api.post(endpoint, data)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        const items = getCollection(storageKey)
        setCollection(storageKey, [...items, res.data])
      }
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        const now = new Date().toISOString()
        const item = { _id: generateId(), ...data, createdAt: now, updatedAt: now }
        const items = getCollection(storageKey)
        setCollection(storageKey, [...items, item])
        return item
      }
      throw error
    }
  },

  async update(id, data) {
    try {
      const res = await api.put(`${endpoint}/${id}`, data)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        const items = getCollection(storageKey).map((item) =>
          item._id === id ? res.data : item
        )
        setCollection(storageKey, items)
      }
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        const now = new Date().toISOString()
        const items = getCollection(storageKey).map((item) =>
          item._id === id ? { ...item, ...data, _id: id, updatedAt: now } : item
        )
        setCollection(storageKey, items)
        return items.find((item) => item._id === id)
      }
      throw error
    }
  },

  async remove(id) {
    try {
      await api.delete(`${endpoint}/${id}`)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        setCollection(
          storageKey,
          getCollection(storageKey).filter((item) => item._id !== id)
        )
      }
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        setCollection(
          storageKey,
          getCollection(storageKey).filter((item) => item._id !== id)
        )
        return
      }
      throw error
    }
  }
})

export const customersService = createCrudService('/customers', STORAGE_KEYS.customers)
export const vehiclesService = createCrudService('/vehicles', STORAGE_KEYS.vehicles)

export const reservationsService = {
  async list() {
    try {
      const res = await api.get('/reservations')
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        setCollection(STORAGE_KEYS.reservations, res.data)
      }
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        if (getCollection(STORAGE_KEYS.reservations).length === 0) {
          ensureSeedData()
        }
        return listReservationsPopulated()
      }
      throw error
    }
  },

  async create(data) {
    try {
      const res = await api.post('/reservations', data)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        const items = getCollection(STORAGE_KEYS.reservations)
        setCollection(STORAGE_KEYS.reservations, [...items, res.data])
      }
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        const now = new Date().toISOString()
        const item = {
          _id: generateId(),
          ...data,
          recordedBy: 'offline-admin',
          createdAt: now,
          updatedAt: now
        }
        const items = getCollection(STORAGE_KEYS.reservations)
        setCollection(STORAGE_KEYS.reservations, [...items, item])
        return populateReservation(item)
      }
      throw error
    }
  },

  async update(id, data) {
    try {
      const res = await api.put(`/reservations/${id}`, data)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        const items = getCollection(STORAGE_KEYS.reservations).map((item) =>
          item._id === id ? res.data : item
        )
        setCollection(STORAGE_KEYS.reservations, items)
      }
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        const now = new Date().toISOString()
        const items = getCollection(STORAGE_KEYS.reservations).map((item) =>
          item._id === id ? { ...item, ...data, _id: id, updatedAt: now } : item
        )
        setCollection(STORAGE_KEYS.reservations, items)
        return populateReservation(items.find((item) => item._id === id))
      }
      throw error
    }
  },

  async remove(id) {
    try {
      await api.delete(`/reservations/${id}`)
      markOnline()
      if (ENABLE_LOCAL_STORAGE) {
        setCollection(
          STORAGE_KEYS.reservations,
          getCollection(STORAGE_KEYS.reservations).filter((item) => item._id !== id)
        )
      }
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        setCollection(
          STORAGE_KEYS.reservations,
          getCollection(STORAGE_KEYS.reservations).filter((item) => item._id !== id)
        )
        return
      }
      throw error
    }
  },

  async exportReport() {
    try {
      const res = await api.get('/reservations/report/export')
      markOnline()
      return res.data
    } catch (error) {
      if (useLocalFallback(error)) {
        markOffline()
        if (getCollection(STORAGE_KEYS.reservations).length === 0) {
          ensureSeedData()
        }
        return buildReportRows()
      }
      throw error
    }
  }
}
