import React, { useEffect, useState } from 'react'
import { isOfflineMode } from '../services/localStore'

const OfflineBanner = () => {
  const [offline, setOffline] = useState(isOfflineMode())

  useEffect(() => {
    const check = () => setOffline(isOfflineMode())
    check()
    window.addEventListener('storage', check)
    const interval = setInterval(check, 1000)
    return () => {
      window.removeEventListener('storage', check)
      clearInterval(interval)
    }
  }, [])

  if (!offline) return null

  return (
    <div className="offline-banner">
      data is stored in your browser (local storage).
    </div>
  )
}

export default OfflineBanner
