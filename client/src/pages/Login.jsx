import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthProvider'
import MessageBox from '../components/MessageBox'

const Login = () => {
  const { user, login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      const params = new URLSearchParams(window.location.search)
      const redirect = params.get('redirect') || '/dashboard'
      navigate(redirect, { replace: true })
    }
  }, [user, navigate])

  const submit = async e => {
    e.preventDefault()
    try {
      await login(username, password)
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="login-container">
      <h2>Vehicle Rental System</h2>
      {msg ? <MessageBox type="error">{msg}</MessageBox> : null}
      <form onSubmit={submit} className="login-form">
        <div className="login-form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Enter username"
            autoFocus
          />
        </div>
        <div className="login-form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        <button type="submit">Login</button>
      </form>
      <div className="small-note" style={{ textAlign: 'center', marginTop: '16px' }}>
        Demo: admin / admin123
      </div>
    </div>
  )
}

export default Login
