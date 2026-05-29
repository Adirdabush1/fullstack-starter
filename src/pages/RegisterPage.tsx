import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth, HTTPError } from '../hooks/useAuth'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { register } = useAuth()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    if (name.length < 3) {
      setError('השם חייב להיות לפחות 3 תווים')
      return
    }
    if (password.length < 6) {
      setError('הסיסמה חייבת להיות לפחות 6 תווים')
      return
    }
    if (password !== confirmPassword) {
      setError('הסיסמאות לא תואמות')
      return
    }
    if (password.includes(' ')) {
      setError('הסיסמה לא יכולה להכיל רווח')
      return
    }

    setIsSubmitting(true)
    try {
      await register(email, name, password)
      navigate('/topics')
    } catch (err) {
      if (err instanceof HTTPError) {
        if (err.status === 409) {
          setError('האימייל כבר רשום')
        } else if (err.status === 400) {
          const body = err.body as { message?: string | string[] }
          setError(Array.isArray(body?.message) ? body.message.join(', ') : (body?.message ?? 'נתונים לא תקינים'))
        } else {
          setError('שגיאה ברישום, נסה שוב')
        }
      } else {
        setError('שגיאה ברישום, נסה שוב')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page">
      <h1>הרשמה</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          שם
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required disabled={isSubmitting} />
        </label>
        <label>
          אימייל
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isSubmitting} />
        </label>
        <label>
          סיסמה
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isSubmitting} />
        </label>
        <label>
          אימות סיסמה
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required disabled={isSubmitting} />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn primary" disabled={isSubmitting}>
          {isSubmitting ? 'נרשם...' : 'הירשם'}
        </button>
      </form>
      <p>כבר יש לך חשבון? <Link to="/login">התחבר כאן</Link></p>
    </section>
  )
}
