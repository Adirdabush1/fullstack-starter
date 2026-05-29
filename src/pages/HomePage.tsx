import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section className="page">
      <h1>ברוכים הבאים</h1>
      <p>אפליקציה ללמידת תכנות והכנה למבחנים.</p>
      <p>בחר נושא ותתחיל ללמוד, או היכנס למצב מבחן.</p>
      <div className="cta-row">
        <Link className="btn primary" to="/topics">בחר נושא ללמידה</Link>
        <Link className="btn" to="/progress">צפה בהתקדמות שלי</Link>
      </div>
    </section>
  )
}
