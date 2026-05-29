import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, setToken, clearToken, getToken } from '../api/client'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
}

interface AuthResponse {
  accessToken: string
  user: AuthUser
}

interface AuthContextValue {
  user: AuthUser | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, name: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      const token = await getToken()
      if (!token) {
        if (mounted) setIsLoading(false)
        return
      }
      try {
        const me = await api.get<AuthUser>('/auth/me')
        if (mounted) setUser(me)
      } catch {
        await clearToken()
      } finally {
        if (mounted) setIsLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  async function login(email: string, password: string) {
    const res = await api.post<AuthResponse>('/auth/login', { email, password })
    await setToken(res.accessToken)
    setUser(res.user)
  }

  async function register(email: string, name: string, password: string) {
    const res = await api.post<AuthResponse>('/auth/register', { email, name, password })
    await setToken(res.accessToken)
    setUser(res.user)
  }

  async function logout() {
    await clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
