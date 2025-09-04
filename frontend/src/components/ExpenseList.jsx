
import React from 'react'

export default function ExpenseList({ items, onDelete }) {
  if (!items.length) return <p>No expenses yet.</p>
  return (
    <table width="100%" cellPadding="8" style={{ borderCollapse: 'collapse', marginTop: '1rem' }}>
      <thead>
        <tr>
          <th align="left">Title</th>
          <th align="left">Category</th>
          <th align="right">Amount</th>
          <th align="left">Date</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {items.map((e) => (
          <tr key={e.id} style={{ borderTop: '1px solid #e5e7eb' }}>
            <td>{e.title}</td>
            <td>{e.category}</td>
            <td align="right">{e.amount}</td>
            <td>{e.date}</td>
            <td>
              <button onClick={() => onDelete(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
