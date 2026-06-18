import React, { useEffect, useState } from 'react'
import { customersService, vehiclesService, reservationsService } from '../services/crudService'
import MessageBox from '../components/MessageBox'

const initialForm = { reservationDate: '', startDate: '', endDate: '', reservationStatus: 'pending', rentalFee: '', customer: '', vehicle: '' }

const Reservations = () => {
  const [list, setList] = useState([])
  const [customers, setCustomers] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState(null)

  const fetch = async () => {
    const [reservations, customersData, vehiclesData] = await Promise.all([
      reservationsService.list(),
      customersService.list(),
      vehiclesService.list()
    ])
    setList(reservations.sort((a, b) => new Date(b.reservationDate) - new Date(a.reservationDate)))
    setCustomers(customersData.sort((a, b) => (a.fullName || '').localeCompare(b.fullName || '')))
    setVehicles(vehiclesData.sort((a, b) => (a.plateNumber || '').localeCompare(b.plateNumber || '')))
  }

  useEffect(() => { fetch() }, [])

  const resetForm = () => {
    setForm(initialForm)
    setEditingId(null)
    setMessage(null)
  }

  const submit = async e => {
    e.preventDefault()
    try {
      if (editingId) {
        await reservationsService.update(editingId, form)
        setMessage({ type: 'success', text: 'Reservation updated' })
      } else {
        await reservationsService.create(form)
        setMessage({ type: 'success', text: 'Reservation created' })
      }
      resetForm()
      fetch()
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Save failed' })
    }
  }

  const editReservation = r => {
    setForm({
      reservationDate: r.reservationDate ? r.reservationDate.split('T')[0] : '',
      startDate: r.startDate ? r.startDate.split('T')[0] : '',
      endDate: r.endDate ? r.endDate.split('T')[0] : '',
      reservationStatus: r.reservationStatus || 'pending',
      rentalFee: r.rentalFee || '',
      customer: r.customer?._id || '',
      vehicle: r.vehicle?._id || ''
    })
    setEditingId(r._id)
    setMessage(null)
  }

  const deleteReservation = async id => {
    if (!window.confirm('Delete this reservation?')) return
    try {
      await reservationsService.remove(id)
      setMessage({ type: 'success', text: 'Reservation deleted' })
      if (editingId === id) resetForm()
      fetch()
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Delete failed' })
    }
  }

  const statusBg = (status) => {
    if (status === 'confirmed') return '#90ee90'
    if (status === 'pending') return '#ffff99'
    if (status === 'cancelled') return '#ff6b6b'
    return '#f0f0f0'
  }

  return (
    <div>
      <h2 className="page-title">Reservations</h2>
      {message && <MessageBox type={message.type}>{message.text}</MessageBox>}
      
      <div className="form-section">
        <h3 style={{ margin: '0 0 12px 0', fontSize: '13px', fontWeight: 'bold' }}>
          {editingId ? 'Edit Reservation' : 'Create New Reservation'}
        </h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <label htmlFor="customer">Customer:</label>
            <select value={form.customer} onChange={e => setForm({ ...form, customer: e.target.value })} required>
              <option value="">-- Select Customer --</option>
              {customers.map(c => <option key={c._id} value={c._id}>{c.fullName}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label htmlFor="vehicle">Vehicle:</label>
            <select value={form.vehicle} onChange={e => setForm({ ...form, vehicle: e.target.value })} required>
              <option value="">-- Select Vehicle --</option>
              {vehicles.map(v => <option key={v._id} value={v._id}>{v.plateNumber} - {v.brand} {v.model}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label htmlFor="reservationDate">Reservation Date:</label>
            <input
              id="reservationDate"
              type="date"
              value={form.reservationDate}
              onChange={e => setForm({ ...form, reservationDate: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="startDate">Start Date:</label>
            <input
              id="startDate"
              type="date"
              value={form.startDate}
              onChange={e => setForm({ ...form, startDate: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="endDate">End Date:</label>
            <input
              id="endDate"
              type="date"
              value={form.endDate}
              onChange={e => setForm({ ...form, endDate: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="rentalFee">Rental Fee:</label>
            <input
              id="rentalFee"
              type="number"
              placeholder="Rental fee"
              value={form.rentalFee}
              onChange={e => setForm({ ...form, rentalFee: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label htmlFor="reservationStatus">Status:</label>
            <select value={form.reservationStatus} onChange={e => setForm({ ...form, reservationStatus: e.target.value })}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update' : 'Create'} Reservation</button>
            {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '13px', fontWeight: 'bold' }}>Reservations List ({list.length})</h3>
        <ul className="data-list">
          {list.map(r => (
            <li key={r._id} className="data-list-item">
              <div className="data-list-item-title">
                <span style={{ backgroundColor: statusBg(r.reservationStatus), padding: '2px 6px', borderRadius: '3px', marginRight: '8px', fontSize: '11px' }}>
                  {r.reservationStatus?.toUpperCase()}
                </span>
                {r.customer?.fullName || 'Unknown'}
              </div>
              <div className="data-list-item-content">
                <div><strong>Vehicle:</strong> {r.vehicle?.plateNumber || 'N/A'} ({r.vehicle?.brand} {r.vehicle?.model})</div>
                <div><strong>Reservation:</strong> {r.reservationDate ? new Date(r.reservationDate).toLocaleDateString() : 'N/A'}</div>
                <div><strong>Period:</strong> {r.startDate ? new Date(r.startDate).toLocaleDateString() : 'N/A'} to {r.endDate ? new Date(r.endDate).toLocaleDateString() : 'N/A'}</div>
                <div><strong>Fee:</strong> ${r.rentalFee || '0'}</div>
              </div>
              <div className="data-list-item-actions">
                <button type="button" onClick={() => editReservation(r)}>Edit</button>
                <button type="button" onClick={() => deleteReservation(r._id)} className="danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="small-note" style={{ textAlign: 'center', padding: '12px' }}>No reservations yet</p>}
      </div>
    </div>
  )
}

export default Reservations
