import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Dashboard from './Dashboard'
import Customers from './Customers'
import Vehicles from './Vehicles'
import Reservations from './Reservations'
import Report from './Report'
import { useAuth } from '../AuthProvider'
import OfflineBanner from '../components/OfflineBanner'

const App = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div>
      <header>
        <h1>Vehicle Rental & Reservation System</h1>
      </header>
      <div className="top-bar">
        <div>
          Signed in as <strong>{user?.username || 'Unknown'}</strong> ({user?.role || 'user'})
        </div>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <OfflineBanner />
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/customers">Customers</Link>
        <Link to="/vehicles">Vehicles</Link>
        <Link to="/reservations">Reservations</Link>
        <Link to="/report">Report</Link>
      </nav>

      <div className="main-container">
        <Routes>
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/customers" element={<Customers/>} />
          <Route path="/vehicles" element={<Vehicles/>} />
          <Route path="/reservations" element={<Reservations/>} />
          <Route path="/report" element={<Report/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
