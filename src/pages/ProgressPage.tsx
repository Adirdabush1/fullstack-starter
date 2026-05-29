
import { Link } from 'react-router-dom'
export default function ProgressPage() {
  return (
    <section className="page">
      <h1>התקדמות שלך</h1>
      <p className="placeholder">[מידע על התקדמות שלך יבוא בשלב 5]</p>
      <Link className="btn primary" to="/topics">חזרה לבחירת נושא</Link>
    </section>
  )
}
