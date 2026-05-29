import { Link } from 'react-router-dom'
import { TOPIC_IDS, topicLabels, topicDescriptions } from '../i18n/strings'

export default function TopicsPage() {
  return (
    <section className="page">
      <h1>בחר נושא</h1>
      <div className="topics-grid">
        {TOPIC_IDS.map(id => (
          <div key={id} className="topic-card">
            <h3>{topicLabels[id]}</h3>
            <p>{topicDescriptions[id]}</p>
            <div className="card-actions">
              <Link className="btn" to={`/learn/${id}`}>למידה</Link>
              <Link className="btn primary" to={`/exam/${id}`}>מבחן</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
