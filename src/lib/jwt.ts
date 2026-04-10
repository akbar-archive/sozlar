import { jwtDecode } from 'jwt-decode'

type TokenPayload = {
  user_id: number
  exp: number
}

function encodeBase64Url(value: string) {
  return btoa(value).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

export function createSessionToken(userId: number) {
  const header = encodeBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = encodeBase64Url(
    JSON.stringify({
      user_id: userId,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
    }),
  )
  const signature = encodeBase64Url(`${header}.${payload}.local-signature`)
  return `${header}.${payload}.${signature}`
}

export function decodeSessionToken(token: string): TokenPayload | null {
  try {
    return jwtDecode<TokenPayload>(token)
  } catch {
    return null
  }
}

export function isTokenValid(token: string | null) {
  if (!token) {
    return false
  }
  const payload = decodeSessionToken(token)
  if (!payload?.exp || !payload.user_id) {
    return false
  }
  return payload.exp * 1000 > Date.now()
}
