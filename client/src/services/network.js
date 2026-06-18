export const isBackendUnavailable = (error) => {
  if (!error) return false
  if (error.response) return false
  return error.code === 'ERR_NETWORK' || error.message === 'Network Error'
}
