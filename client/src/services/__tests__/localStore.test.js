import { describe, it, expect, beforeEach } from 'vitest'
import {
  STORAGE_KEYS,
  getCollection,
  setCollection,
  generateId,
  ensureSeedData,
  populateReservation,
  buildReportRows,
  setOfflineMode,
  isOfflineMode,
  setOfflineUser,
  getOfflineUser
} from '../localStore'

describe('localStore', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('generates unique ids', () => {
    const id1 = generateId()
    const id2 = generateId()
    expect(id1).toBeTruthy()
    expect(id2).toBeTruthy()
    expect(id1).not.toBe(id2)
  })

  it('stores and retrieves collections', () => {
    const customers = [{ _id: '1', fullName: 'Test User' }]
    setCollection(STORAGE_KEYS.customers, customers)
    expect(getCollection(STORAGE_KEYS.customers)).toEqual(customers)
  })

  it('seeds default data when empty', () => {
    ensureSeedData()
    expect(getCollection(STORAGE_KEYS.customers).length).toBe(1)
    expect(getCollection(STORAGE_KEYS.vehicles).length).toBe(1)
    expect(getCollection(STORAGE_KEYS.reservations).length).toBe(1)
  })

  it('populates reservation with customer and vehicle', () => {
    ensureSeedData()
    const reservation = getCollection(STORAGE_KEYS.reservations)[0]
    const populated = populateReservation(reservation)
    expect(populated.customer?.fullName).toBe('Benjamin Ngoma')
    expect(populated.vehicle?.plateNumber).toBe('RAB 123A')
  })

  it('builds report rows from local data', () => {
    ensureSeedData()
    const rows = buildReportRows()
    expect(rows.length).toBe(1)
    expect(rows[0].customerFullName).toBe('Benjamin Ngoma')
    expect(rows[0].vehiclePlateNumber).toBe('RAB 123A')
  })

  it('tracks offline mode and user', () => {
    expect(isOfflineMode()).toBe(false)
    setOfflineMode(true)
    expect(isOfflineMode()).toBe(true)

    const user = { id: 'offline-admin', username: 'admin', role: 'admin' }
    setOfflineUser(user)
    expect(getOfflineUser()).toEqual(user)
  })
})
