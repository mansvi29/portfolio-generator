import axios from 'axios'

function normalizeBaseUrl(raw?: string) {
  let url = (raw || 'http://localhost:4000/api').trim()
  // remove trailing slash(es)
  url = url.replace(/\/+$/g, '')
  // ensure single /api suffix
  if (/\/api$/i.test(url)) return url
  if (/\/api$/i.test(url.replace(/\/+$/g, ''))) return url.replace(/\/+$/g, '')
  return `${url}/api`
}

const instance = axios.create({
  baseURL: normalizeBaseUrl(import.meta.env.VITE_API_URL)
})

export default instance

export function authHeaders() {
  const token = localStorage.getItem('token')
  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : ''
    }
  }
}