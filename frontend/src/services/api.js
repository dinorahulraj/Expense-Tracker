
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/'
})

export async function listExpenses(filters={}) {
  const params = {}
  if (filters.category) params.category = filters.category
  if (filters.start) params.start = filters.start
  if (filters.end) params.end = filters.end
  const { data } = await api.get('expenses/', { params })
  return data
}

export async function createExpense(payload) {
  const { data } = await api.post('expenses/', payload)
  return data
}

export async function deleteExpense(id) {
  await api.delete(`expenses/${id}/`)
}

export async function getSummary(filters={}) {
  const params = {}
  if (filters.category) params.category = filters.category
  if (filters.start) params.start = filters.start
  if (filters.end) params.end = filters.end
  const { data } = await api.get('expenses/summary/', { params })
  return data
}
