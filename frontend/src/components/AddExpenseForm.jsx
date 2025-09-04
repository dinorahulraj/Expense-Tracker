
import React, { useState } from 'react'

const initial = { title: '', amount: '', category: 'other', date: '', description: '' }

export default function AddExpenseForm({ onAdd }) {
  const [form, setForm] = useState(initial)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.amount || !form.date) return
    await onAdd({ ...form, amount: parseFloat(form.amount) })
    setForm(initial)
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto', alignItems: 'end' }}>
      <div>
        <label>Title<br/><input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} /></label>
      </div>
      <div>
        <label>Amount<br/><input type="number" step="0.01" value={form.amount} onChange={e=>setForm({...form, amount:e.target.value})} /></label>
      </div>
      <div>
        <label>Category<br/>
          <select value={form.category} onChange={e=>setForm({...form, category:e.target.value})}>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="bills">Bills</option>
            <option value="entertainment">Entertainment</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>
      <div>
        <label>Date<br/><input type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} /></label>
      </div>
      <div>
        <label>Description<br/><input value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /></label>
      </div>
      <div>
        <button type="submit">Add</button>
      </div>
    </form>
  )
}
