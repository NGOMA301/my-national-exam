import React, { useEffect, useState } from 'react'
import { customersService } from '../services/crudService'
import MessageBox from '../components/MessageBox'

const initialForm = { fullName: '', nationalId: '', phone: '', email: '', address: '' }

const Customers = () => {
  const [list, setList] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState(null)

  const fetchList = async () => {
    const data = await customersService.list()
    setList(data.sort((a, b) => (a.fullName || '').localeCompare(b.fullName || '')))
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
        await customersService.update(editingId, form)
        setMessage({ type: 'success', text: 'Customer updated' })
      } else {
        await customersService.create(form)
        setMessage({ type: 'success', text: 'Customer created' })
      }
      resetForm()
      fetchList()
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Save failed' })
    }
  }

  const editCustomer = c => {
    setForm({ fullName: c.fullName || '', nationalId: c.nationalId || '', phone: c.phone || '', email: c.email || '', address: c.address || '' })
    setEditingId(c._id)
    setMessage(null)
  }

  const deleteCustomer = async id => {
    if (!window.confirm('Delete this customer?')) return
    try {
      await customersService.remove(id)
      setMessage({ type: 'success', text: 'Customer deleted' })
      if (editingId === id) resetForm()
      fetchList()
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Delete failed' })
    }
  }

  return (
    <div>
      <h2 className="page-title">Customers</h2>
      {message && <MessageBox type={message.type}>{message.text}</MessageBox>}
      
      <div className="form-section">
        <h3 style={{ margin: '0 0 12px 0', fontSize: '13px', fontWeight: 'bold' }}>
          {editingId ? 'Edit Customer' : 'Add New Customer'}
        </h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <label htmlFor="fullName">Full Name:</label>
            <input
              id="fullName"
              type="text"
              placeholder="Full name"
              value={form.fullName}
              onChange={e => setForm({ ...form, fullName: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="nationalId">National ID:</label>
            <input
              id="nationalId"
              type="text"
              placeholder="National ID"
              value={form.nationalId}
              onChange={e => setForm({ ...form, nationalId: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="phone">Phone:</label>
            <input
              id="phone"
              type="tel"
              placeholder="Phone number"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label htmlFor="address">Address:</label>
            <input
              id="address"
              type="text"
              placeholder="Address"
              value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })}
            />
          </div>
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update' : 'Add'} Customer</button>
            {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '13px', fontWeight: 'bold' }}>Customers List ({list.length})</h3>
        <ul className="data-list">
          {list.map(c => (
            <li key={c._id} className="data-list-item">
              <div className="data-list-item-title">{c.fullName}</div>
              <div className="data-list-item-content">
                <div><strong>ID:</strong> {c.nationalId}</div>
                <div><strong>Phone:</strong> {c.phone || 'N/A'}</div>
                <div><strong>Email:</strong> {c.email || 'N/A'}</div>
                <div><strong>Address:</strong> {c.address || 'N/A'}</div>
              </div>
              <div className="data-list-item-actions">
                <button type="button" onClick={() => editCustomer(c)}>Edit</button>
                <button type="button" onClick={() => deleteCustomer(c._id)} className="danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="small-note" style={{ textAlign: 'center', padding: '12px' }}>No customers yet</p>}
      </div>
    </div>
  )
}

export default Customers
