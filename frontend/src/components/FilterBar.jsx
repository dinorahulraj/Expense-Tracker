
import React from 'react'

export default function FilterBar({ filters, onChange }) {
  const set = (k, v) => onChange({ ...filters, [k]: v })
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'end', margin: '1rem 0' }}>
      <div>
        <label>Category<br/>
          <select value={filters.category} onChange={e=>set('category', e.target.value)}>
            <option value="">All</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="bills">Bills</option>
            <option value="entertainment">Entertainment</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>
      <div>
        <label>Start<br/><input type="date" value={filters.start} onChange={e=>set('start', e.target.value)} /></label>
      </div>
      <div>
        <label>End<br/><input type="date" value={filters.end} onChange={e=>set('end', e.target.value)} /></label>
      </div>
    </div>
  )
}
