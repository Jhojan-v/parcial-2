import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from 'react'

type AuthContextValue = {
  user: string | null
  login: (email: string) => void
  logout: () => void
}

const AUTH_STORAGE_KEY = 'parcial2-auth-user'

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<string | null>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem(AUTH_STORAGE_KEY)

    if (savedUser) {
      setUser(savedUser)
    }
  }, [])

  const login = (email: string) => {
    const normalizedEmail = email.trim().toLowerCase()
    localStorage.setItem(AUTH_STORAGE_KEY, normalizedEmail)
    setUser(normalizedEmail)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider')
  }

  return context
}
