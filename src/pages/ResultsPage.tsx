import { useLocation, Link } from 'react-router-dom'
import { getTopicLabel } from '../i18n/strings'

type ResultsState = {
  score: number
  total: number
  topic: string
}

export default function ResultsPage() {
  const location = useLocation()
  const state = location.state as ResultsState | null

  if (!state) {
    return (
      <section className="page">
        <h1>אין תוצאות להצגה</h1>
        <p>נראה שהגעת לכאן ישירות בלי לסיים מבחן.</p>
        <Link className="btn primary" to="/topics">חזרה לבחירת נושא</Link>
      </section>
    )
  }

  const percent = Math.round((state.score / state.total) * 100)

  return (
    <section className="page">
      <h1>תוצאות — {getTopicLabel(state.topic)}</h1>
      <p className="score">ענית נכון על {state.score} מתוך {state.total} ({percent}%)</p>
      <p className="placeholder">[פירוט שאלה-שאלה יבוא בשלב 5]</p>
      <div className="cta-row">
        <Link className="btn" to="/topics">נושא אחר</Link>
        <Link className="btn primary" to={`/exam/${state.topic}`}>מבחן נוסף</Link>
      </div>
    </section>
  )
}
