export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null

  const value = `; ${document.cookie}`

  const parts = value.split(`; ${name}=`)

  if (parts.length === 2) {
    return parts.pop()?.split(';').shift() || null
  }

  return null
}

export function setCookie(
  name: string,
  value: string,
  options?: {
    maxAge?: number
    path?: string
    domain?: string
  },
) {
  if (typeof document === 'undefined') return

  const { maxAge = 30 * 24 * 60 * 60, path = '/', domain } = options || {}

  let cookie = `${name}=${value}; max-age=${maxAge}; path=${path}`

  if (domain) {
    cookie += `; domain=${domain}`
  }

  document.cookie = cookie
}

export function deleteCookie(name: string, domain?: string) {
  if (typeof document === 'undefined') return

  let cookie = `${name}=; max-age=0; path=/`

  if (domain) {
    cookie += `; domain=${domain}`
  }

  document.cookie = cookie
}
