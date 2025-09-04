
import React, { useEffect, useState } from 'react'
import { listExpenses, createExpense, deleteExpense, getSummary } from './services/api.js'
import ExpenseList from './components/ExpenseList.jsx'
import AddExpenseForm from './components/AddExpenseForm.jsx'
import FilterBar from './components/FilterBar.jsx'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [filters, setFilters] = useState({ category: '', start: '', end: '' })
  const [summary, setSummary] = useState({ total: 0, by_category: [] })
  const load = async () => {
    const data = await listExpenses(filters)
    setExpenses(data)
    setSummary(await getSummary(filters))
  }
  useEffect(() => { load() }, [filters])

  const onAdd = async (payload) => {
    await createExpense(payload)
    await load()
  }

  const onDelete = async (id) => {
    await deleteExpense(id)
    await load()
  }

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'Inter, system-ui, Arial' }}>
      <h1>Expense Tracker</h1>
      <FilterBar filters={filters} onChange={setFilters} />
      <section style={{ margin: '1rem 0', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h3>Summary</h3>
        <div>Total: {summary.total}</div>
        <ul>
          {summary.by_category.map((c) => (
            <li key={c.category}>{c.category}: {c.total}</li>
          ))}
        </ul>
      </section>
      <AddExpenseForm onAdd={onAdd} />
      <ExpenseList items={expenses} onDelete={onDelete} />
    </div>
  )
}
