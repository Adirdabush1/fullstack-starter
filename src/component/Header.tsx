import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Header() {
  const { user, isLoading, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="app-header">
      <NavLink to="/" className="logo">
        CodeMode<span className="logo-accent">.</span>Learning
      </NavLink>

      <nav className="main-nav">
        <NavLink
          to="/topics"
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          נושאים
        </NavLink>
        <NavLink
          to="/progress"
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          התקדמות
        </NavLink>

        {isLoading ? null : user ? (
          <>
            <span className="nav-link" style={{ cursor: 'default' }}>שלום, {user.name}</span>
            <button onClick={handleLogout} className="btn">התנתק</button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              התחברות
            </NavLink>
            <NavLink to="/register" className="btn primary">
              הרשמה
            </NavLink>
          </>
        )}
      </nav>
    </header>
  )
}
