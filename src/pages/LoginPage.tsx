import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth, HTTPError } from '../hooks/useAuth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await login(email, password)
      navigate('/topics')
    } catch (err) {
      if (err instanceof HTTPError && err.status === 401) {
        setError('אימייל או סיסמה שגויים')
      } else {
        setError('שגיאה בהתחברות, נסה שוב')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page">
      <h1>התחברות</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          אימייל
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isSubmitting}
          />
        </label>
        <label>
          סיסמה
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isSubmitting}
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn primary" disabled={isSubmitting}>
          {isSubmitting ? 'מתחבר...' : 'התחבר'}
        </button>
      </form>
      <p>אין לך חשבון? <Link to="/register">הרשם כאן</Link></p>
    </section>
  )
}
