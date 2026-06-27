const API_BASE = 'http://localhost/Proyecto_Luna_Avion/Backend/API/index.php'

async function request(method, urlParams, body) {
  const queryString = urlParams
    ? '?' + new URLSearchParams(
        Object.entries(urlParams).filter(([, v]) => v !== undefined && v !== null && v !== '')
      ).toString()
    : ''

  const headers = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('token')
  if (token) headers['Authorization'] = `Bearer ${token}`

  const options = {
    method,
    headers,
  }
  if (body) options.body = JSON.stringify(body)

  const res = await fetch(API_BASE + queryString, options)

  if (!res.ok) {
    throw new Error(`Error del servidor (${res.status})`)
  }

  let data
  try {
    data = await res.json()
  } catch {
    throw new Error('El servidor respondió con un formato inválido')
  }

  if (data?.status === 'success') {
    return data
  }

  throw new Error(data?.message || 'Error desconocido del servidor')
}

export function get(endpoint, params = {}) {
  return request('GET', { url: endpoint, ...params })
}

export function post(endpoint, body) {
  return request('POST', { url: endpoint }, body)
}
