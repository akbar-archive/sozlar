import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { clearStoredSession, signinUser, signupUser, validateSession } from '../lib/auth'
import type { User } from '../types/auth'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  signin: (username: string, password: string) => Promise<void>
  signup: (name: string, username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    validateSession()
      .then((validatedUser) => {
        setUser(validatedUser)
      })
      .finally(() => setIsLoading(false))
  }, [])

  async function signin(username: string, password: string) {
    const { user: signedInUser } = await signinUser(username, password)
    setUser(signedInUser)
  }

  async function signup(name: string, username: string, password: string) {
    await signupUser(username, password, name)
    const { user: signedInUser } = await signinUser(username, password)
    setUser(signedInUser)
  }

  function logout() {
    clearStoredSession()
    sessionStorage.removeItem('selected_word_ids')
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), isLoading, signin, signup, logout }),
    [isLoading, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
