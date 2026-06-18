import { describe, it, expect, beforeEach, vi } from 'vitest'

vi.mock('../../api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}))

vi.mock('../../config', () => ({
  ENABLE_LOCAL_STORAGE: true
}))

import api from '../../api'
import { customersService } from '../crudService'
import { STORAGE_KEYS, getCollection, setCollection } from '../localStore'

const networkError = () => {
  const err = new Error('Network Error')
  err.code = 'ERR_NETWORK'
  return err
}

describe('crudService fallback', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('falls back to local storage on list when backend is down', async () => {
    const localCustomers = [{ _id: 'local-1', fullName: 'Offline User' }]
    setCollection(STORAGE_KEYS.customers, localCustomers)
    api.get.mockRejectedValue(networkError())

    const result = await customersService.list()
    expect(result).toEqual(localCustomers)
    expect(api.get).toHaveBeenCalledWith('/customers')
  })

  it('creates in local storage when backend is down', async () => {
    api.post.mockRejectedValue(networkError())

    const created = await customersService.create({
      fullName: 'New Customer',
      nationalId: '999',
      phone: '123'
    })

    expect(created.fullName).toBe('New Customer')
    expect(getCollection(STORAGE_KEYS.customers).length).toBe(1)
  })

  it('updates in local storage when backend is down', async () => {
    setCollection(STORAGE_KEYS.customers, [{
      _id: 'cust-1',
      fullName: 'Old Name',
      nationalId: '111'
    }])
    api.put.mockRejectedValue(networkError())

    const updated = await customersService.update('cust-1', { fullName: 'New Name' })
    expect(updated.fullName).toBe('New Name')
    expect(getCollection(STORAGE_KEYS.customers)[0].fullName).toBe('New Name')
  })

  it('deletes from local storage when backend is down', async () => {
    setCollection(STORAGE_KEYS.customers, [
      { _id: 'cust-1', fullName: 'A' },
      { _id: 'cust-2', fullName: 'B' }
    ])
    api.delete.mockRejectedValue(networkError())

    await customersService.remove('cust-1')
    expect(getCollection(STORAGE_KEYS.customers).length).toBe(1)
    expect(getCollection(STORAGE_KEYS.customers)[0]._id).toBe('cust-2')
  })

  it('uses API and caches when backend is available', async () => {
    const serverData = [{ _id: 'srv-1', fullName: 'Server User' }]
    api.get.mockResolvedValue({ data: serverData })

    const result = await customersService.list()
    expect(result).toEqual(serverData)
    expect(getCollection(STORAGE_KEYS.customers)).toEqual(serverData)
  })
})
