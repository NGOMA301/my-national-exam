import React from 'react'

const Dashboard = () => (
  <div>
    <h2 className="page-title">Dashboard</h2>
    <div className="form-section">
      <p>Welcome to the Vehicle Rental & Reservation System.</p>
      <p>Use the navigation menu above to manage:</p>
      <ul style={{ marginLeft: '20px', fontSize: '12px' }}>
        <li><strong>Customers</strong> - Register and manage customer information</li>
        <li><strong>Vehicles</strong> - Manage vehicle inventory and availability</li>
        <li><strong>Reservations</strong> - Track reservations and rental agreements</li>
        <li><strong>Report</strong> - View consolidated rental reports</li>
      </ul>
    </div>
  </div>
)

export default Dashboard
