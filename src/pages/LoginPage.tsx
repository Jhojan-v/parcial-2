import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email.trim()) {
      return
    }

    login(email)
    navigate('/', { replace: true })
  }

  return (
    <main className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">Parcial 2</p>
        <h1>Explorador jerarquico de archivos</h1>
        <p>
          Inicia sesion con tu correo
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Correo institucional</label>
          <input
            id="email"
            type="email"
            placeholder="tu.correo@universidad.edu"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button type="submit">Entrar al explorador</button>
        </form>
      </section>
    </main>
  )
}
