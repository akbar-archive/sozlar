import { createSessionToken, decodeSessionToken, isTokenValid } from './jwt'
import { supabase } from './supabaseClient'
import type { Session, User } from '../types/auth'

const TOKEN_KEY = 'token'
const USER_ID_KEY = 'user_id'

function parseUserId(raw: string | null) {
  if (!raw) {
    return null
  }
  const parsed = Number(raw)
  return Number.isNaN(parsed) ? null : parsed
}

async function hashPassword(password: string) {
  const encoded = new TextEncoder().encode(password)
  const buffer = await crypto.subtle.digest('SHA-256', encoded)
  const bytes = new Uint8Array(buffer)
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export function getStoredSession(): Session | null {
  const token = localStorage.getItem(TOKEN_KEY)
  const userId = parseUserId(localStorage.getItem(USER_ID_KEY))
  if (!token || userId === null) {
    return null
  }
  return { token, userId }
}

export function clearStoredSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_ID_KEY)
}

export function saveSession(session: Session) {
  localStorage.setItem(TOKEN_KEY, session.token)
  localStorage.setItem(USER_ID_KEY, String(session.userId))
}

export async function signupUser(username: string, password: string, name?: string) {
  const normalizedUsername = username.trim().toLowerCase()
  const passwordHash = await hashPassword(password)
  const existing = await supabase
    .from('users')
    .select('id')
    .eq('username', normalizedUsername)
    .maybeSingle()

  if (existing.data) {
    throw new Error('Username is already in use')
  }

  const response = await supabase
    .from('users')
    .insert({
      username: normalizedUsername,
      password_hash: passwordHash,
      name: name?.trim() || normalizedUsername,
    })
    .select('id,name,username')
    .single<User>()

  if (response.error || !response.data) {
    throw new Error(response.error?.message || 'Unable to create account')
  }

  return response.data
}

export async function signinUser(username: string, password: string) {
  const normalizedUsername = username.trim().toLowerCase()
  const passwordHash = await hashPassword(password)
  const response = await supabase
    .from('users')
    .select('id,name,username,password_hash')
    .eq('username', normalizedUsername)
    .maybeSingle<User & { password_hash: string }>()

  if (response.error || !response.data) {
    throw new Error('Invalid credentials')
  }

  if (response.data.password_hash !== passwordHash) {
    throw new Error('Invalid credentials')
  }

  const token = createSessionToken(response.data.id)
  const session = { token, userId: response.data.id }
  saveSession(session)

  return { user: response.data, session }
}

export async function validateSession() {
  const session = getStoredSession()
  if (!session || !isTokenValid(session.token)) {
    clearStoredSession()
    return null
  }

  const payload = decodeSessionToken(session.token)
  if (!payload?.user_id || Number(payload.user_id) !== session.userId) {
    clearStoredSession()
    return null
  }

  const response = await supabase
    .from('users')
    .select('id,name,username')
    .eq('id', session.userId)
    .maybeSingle<User>()

  if (response.error || !response.data) {
    clearStoredSession()
    return null
  }

  return response.data
}
