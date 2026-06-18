import React from 'react'

const MessageBox = ({ type, children }) => {
  const className = type === 'error' ? 'message error' : type === 'success' ? 'message success' : 'message'
  return <div className={className}>{children}</div>
}

export default MessageBox
