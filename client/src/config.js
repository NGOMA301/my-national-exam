export const ENABLE_LOCAL_STORAGE =
  import.meta.env.VITE_ENABLE_LOCAL_STORAGE === 'true'

export const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
