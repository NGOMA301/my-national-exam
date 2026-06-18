import React, { useEffect, useState } from 'react'
import { vehiclesService } from '../services/crudService'
import MessageBox from '../components/MessageBox'

const initialForm = { plateNumber: '', brand: '', model: '', year: '', vehicleType: '', purchasePrice: '', status: 'available' }

const Vehicles = () => {
  const [list, setList] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState(null)

  const fetchList = async () => {
    const data = await vehiclesService.list()
    setList(data.sort((a, b) => (a.plateNumber || '').localeCompare(b.plateNumber || '')))
  }

  useEffect(() => { fetchList() }, [])

  const resetForm = () => {
    setForm(initialForm)
    setEditingId(null)
    setMessage(null)
  }

  const submit = async e => {
    e.preventDefault()
    try {
      if (editingId) {
        await vehiclesService.update(editingId, form)
        setMessage({ type: 'success', text: 'Vehicle updated' })
      } else {
        await vehiclesService.create(form)
        setMessage({ type: 'success', text: 'Vehicle created' })
      }
      resetForm()
      fetchList()
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Save failed' })
    }
  }

  const editVehicle = v => {
    setForm({ plateNumber: v.plateNumber || '', brand: v.brand || '', model: v.model || '', year: v.year || '', vehicleType: v.vehicleType || '', purchasePrice: v.purchasePrice || '', status: v.status || 'available' })
    setEditingId(v._id)
    setMessage(null)
  }

  const deleteVehicle = async id => {
    if (!window.confirm('Delete this vehicle?')) return
    try {
      await vehiclesService.remove(id)
      setMessage({ type: 'success', text: 'Vehicle deleted' })
      if (editingId === id) resetForm()
      fetchList()
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Delete failed' })
    }
  }

  const statusBg = (status) => {
    if (status === 'available') return '#90ee90'
    if (status === 'reserved') return '#ffff99'
    if (status === 'maintenance') return '#ff6b6b'
    return '#f0f0f0'
  }

  return (
    <div>
      <h2 className="page-title">Vehicles</h2>
      {message && <MessageBox type={message.type}>{message.text}</MessageBox>}
      
      <div className="form-section">
        <h3 style={{ margin: '0 0 12px 0', fontSize: '13px', fontWeight: 'bold' }}>
          {editingId ? 'Edit Vehicle' : 'Add New Vehicle'}
        </h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <label htmlFor="plateNumber">Plate Number:</label>
            <input
              id="plateNumber"
              type="text"
              placeholder="Plate number"
              value={form.plateNumber}
              onChange={e => setForm({ ...form, plateNumber: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="brand">Brand:</label>
            <input
              id="brand"
              type="text"
              placeholder="Brand"
              value={form.brand}
              onChange={e => setForm({ ...form, brand: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="model">Model:</label>
            <input
              id="model"
              type="text"
              placeholder="Model"
              value={form.model}
              onChange={e => setForm({ ...form, model: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="year">Year:</label>
            <input
              id="year"
              type="number"
              placeholder="Year"
              value={form.year}
              onChange={e => setForm({ ...form, year: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label htmlFor="vehicleType">Type:</label>
            <input
              id="vehicleType"
              type="text"
              placeholder="Vehicle type"
              value={form.vehicleType}
              onChange={e => setForm({ ...form, vehicleType: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label htmlFor="purchasePrice">Purchase Price:</label>
            <input
              id="purchasePrice"
              type="number"
              placeholder="Purchase price"
              value={form.purchasePrice}
              onChange={e => setForm({ ...form, purchasePrice: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label htmlFor="status">Status:</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update' : 'Add'} Vehicle</button>
            {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '13px', fontWeight: 'bold' }}>Vehicles List ({list.length})</h3>
        <ul className="data-list">
          {list.map(v => (
            <li key={v._id} className="data-list-item">
              <div className="data-list-item-title">
                <span style={{ backgroundColor: statusBg(v.status), padding: '2px 6px', borderRadius: '3px', marginRight: '8px', fontSize: '11px' }}>
                  {v.status?.toUpperCase()}
                </span>
                {v.plateNumber}
              </div>
              <div className="data-list-item-content">
                <div><strong>Brand/Model:</strong> {v.brand} {v.model}</div>
                <div><strong>Year:</strong> {v.year || 'N/A'}</div>
                <div><strong>Type:</strong> {v.vehicleType || 'N/A'}</div>
                <div><strong>Purchase Price:</strong> ${v.purchasePrice || 'N/A'}</div>
              </div>
              <div className="data-list-item-actions">
                <button type="button" onClick={() => editVehicle(v)}>Edit</button>
                <button type="button" onClick={() => deleteVehicle(v._id)} className="danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="small-note" style={{ textAlign: 'center', padding: '12px' }}>No vehicles yet</p>}
      </div>
    </div>
  )
}

export default Vehicles
