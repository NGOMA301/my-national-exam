import React, { useEffect, useState } from 'react'
import { reservationsService } from '../services/crudService'

const Report = () => {
  const [rows, setRows] = useState([])
  const fetch = async () => {
    const data = await reservationsService.exportReport()
    setRows(data.sort((a, b) => new Date(b.reservationDate) - new Date(a.reservationDate)))
  }
  useEffect(() => { fetch() }, [])

  return (
    <div>
      <h2 className="page-title">Reservation-Rental Report</h2>
      <div style={{ marginBottom: '12px', fontSize: '12px', color: '#666' }}>
        Total Records: <strong>{rows.length}</strong>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>ID</th>
              <th>Phone</th>
              <th>Vehicle</th>
              <th>Plate</th>
              <th>Type</th>
              <th>Reservation Date</th>
              <th>Rental Period</th>
              <th>Status</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td><strong>{r.customerFullName || 'N/A'}</strong></td>
                <td>{r.customerNationalId || 'N/A'}</td>
                <td>{r.customerPhone || 'N/A'}</td>
                <td>{r.vehicleBrand || 'N/A'} {r.vehicleModel || ''}</td>
                <td><strong>{r.vehiclePlateNumber || 'N/A'}</strong></td>
                <td>{r.vehicleType || 'N/A'}</td>
                <td>{r.reservationDate ? new Date(r.reservationDate).toLocaleDateString() : 'N/A'}</td>
                <td>
                  {r.rentalStart ? new Date(r.rentalStart).toLocaleDateString() : 'N/A'}
                  {r.rentalEnd ? ` to ${new Date(r.rentalEnd).toLocaleDateString()}` : ''}
                </td>
                <td>
                  <span style={{
                    padding: '2px 6px',
                    backgroundColor: r.reservationStatus === 'confirmed' ? '#90ee90' : r.reservationStatus === 'pending' ? '#ffff99' : '#ff6b6b',
                    borderRadius: '3px',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}>
                    {r.reservationStatus || 'N/A'}
                  </span>
                </td>
                <td>${r.rentalFee || '0'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="small-note" style={{ textAlign: 'center', padding: '12px' }}>No rental data available</p>}
    </div>
  )
}

export default Report
