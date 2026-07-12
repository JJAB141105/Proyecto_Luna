const API_BASE = 'http://localhost/Proyecto_Luna_Avion/Backend/API/index.php'

let isRefreshing = false
let refreshSubscribers = []

function onRefreshed(newToken) {
  refreshSubscribers.forEach((cb) => cb(newToken))
  refreshSubscribers = []
}

function getRefreshToken() {
  return localStorage.getItem('refresh_token') || sessionStorage.getItem('refresh_token')
}

function setRefreshToken(token, remember) {
  if (remember) {
    localStorage.setItem('refresh_token', token)
    sessionStorage.removeItem('refresh_token')
  } else {
    sessionStorage.setItem('refresh_token', token)
    localStorage.removeItem('refresh_token')
  }
}

function clearTokens() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('user_type')
  localStorage.removeItem('user_id')
  sessionStorage.removeItem('refresh_token')
}

function saveLoginData(data, remember) {
  localStorage.setItem('access_token', data.access_token)
  setRefreshToken(data.refresh_token, remember)
  localStorage.setItem('user_type', data.user_type)
  localStorage.setItem('user_id', String(data.user_id))
}

function redirectToLogin() {
  clearTokens()
  window.location.href = '/login'
}

async function attemptRefresh() {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    redirectToLogin()
    return null
  }

  try {
    const res = await fetch(API_BASE + '?url=refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    })
    const data = await res.json()
    if (data.status === 'success') {
      const remember = !!localStorage.getItem('refresh_token')
      localStorage.setItem('access_token', data.data.access_token)
      setRefreshToken(data.data.refresh_token, remember)
      return data.data.access_token
    }
  } catch {
    // refresh failed
  }

  redirectToLogin()
  return null
}

async function request(method, urlParams, body) {
  const queryString = urlParams
    ? '?' + new URLSearchParams(
        Object.entries(urlParams).filter(([, v]) => v !== undefined && v !== null && v !== '')
      ).toString()
    : ''

  const headers = { 'Content-Type': 'application/json' }
  const accessToken = localStorage.getItem('access_token')
  if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`

  const options = { method, headers }
  if (body) options.body = JSON.stringify(body)

  let res = await fetch(API_BASE + queryString, options)

  // ── auto-refresh on 401 ──
  if (res.status === 401) {
    if (!isRefreshing) {
      isRefreshing = true
      const newToken = await attemptRefresh()
      isRefreshing = false

      if (newToken) {
        onRefreshed(newToken)
        headers['Authorization'] = `Bearer ${newToken}`
        res = await fetch(API_BASE + queryString, { method, headers, body: options.body })
      } else {
        throw new Error('Sesión expirada')
      }
    } else {
      // another request is already refreshing; wait for it
      const newToken = await new Promise((resolve) => {
        refreshSubscribers.push(resolve)
      })
      headers['Authorization'] = `Bearer ${newToken}`
      res = await fetch(API_BASE + queryString, { method, headers, body: options.body })
    }
  }

  if (!res.ok) {
    const errorBody = await res.json().catch(() => null)
    throw new Error(errorBody?.message || `Error del servidor (${res.status})`)
  }

  let data
  try {
    data = await res.json()
  } catch {
    const text = await res.text().catch(() => '')
    const snippet = text.substring(0, 200)
    throw new Error(`El servidor respondió con un formato inválido${snippet ? ': ' + snippet : ''}`)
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

export async function postFormData(endpoint, formData, params = {}) {
  const queryParams = new URLSearchParams({ url: endpoint, ...params })
  const queryString = '?' + queryParams.toString()

  const headers = {}
  const accessToken = localStorage.getItem('access_token')
  if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`

  const options = { method: 'POST', headers, body: formData }

  let res = await fetch(API_BASE + queryString, options)

  if (res.status === 401) {
    if (!isRefreshing) {
      isRefreshing = true
      const newToken = await attemptRefresh()
      isRefreshing = false

      if (newToken) {
        onRefreshed(newToken)
        headers['Authorization'] = `Bearer ${newToken}`
        res = await fetch(API_BASE + queryString, { method: 'POST', headers, body: formData })
      } else {
        throw new Error('Sesión expirada')
      }
    } else {
      const newToken = await new Promise((resolve) => {
        refreshSubscribers.push(resolve)
      })
      headers['Authorization'] = `Bearer ${newToken}`
      res = await fetch(API_BASE + queryString, { method: 'POST', headers, body: formData })
    }
  }

  if (!res.ok) {
    const errorBody = await res.json().catch(() => null)
    throw new Error(errorBody?.message || `Error del servidor (${res.status})`)
  }

  let data
  try {
    data = await res.json()
  } catch {
    const text = await res.text().catch(() => '')
    const snippet = text.substring(0, 200)
    throw new Error(`El servidor respondió con un formato inválido${snippet ? ': ' + snippet : ''}`)
  }

  if (data?.status === 'success') {
    return data
  }

  throw new Error(data?.message || 'Error desconocido del servidor')
}

export function del(endpoint, params = {}) {
  return request('DELETE', { url: endpoint, ...params })
}

export { saveLoginData, clearTokens, getRefreshToken, attemptRefresh }
