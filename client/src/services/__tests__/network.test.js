import { describe, it, expect } from 'vitest'
import { isBackendUnavailable } from '../network'

describe('network', () => {
  it('detects network errors as backend unavailable', () => {
    expect(isBackendUnavailable({ message: 'Network Error' })).toBe(true)
    expect(isBackendUnavailable({ code: 'ERR_NETWORK' })).toBe(true)
    expect(isBackendUnavailable({})).toBe(false)
    expect(isBackendUnavailable({ response: { status: 500 } })).toBe(false)
    expect(isBackendUnavailable({ response: { status: 401 } })).toBe(false)
  })
})
