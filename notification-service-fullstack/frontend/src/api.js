const BASE = '/api/notifications'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  })
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = await response.json()
      message = body.message || body.detail || message
    } catch {}
    throw new Error(message)
  }
  if (response.status === 204) return null
  return response.json()
}

export const api = {
  list: (filters = {}) => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => value && params.set(key, value))
    return request(`${BASE}?${params.toString()}`)
  },
  stats: () => request(`${BASE}/stats`),
  create: (data) => request(BASE, { method: 'POST', body: JSON.stringify(data) }),
  read: (id) => request(`${BASE}/${id}/read`, { method: 'PATCH' }),
  unread: (id) => request(`${BASE}/${id}/unread`, { method: 'PATCH' }),
  archive: (id) => request(`${BASE}/${id}/archive`, { method: 'PATCH' }),
  remove: (id) => request(`${BASE}/${id}`, { method: 'DELETE' })
}
