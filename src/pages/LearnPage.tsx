import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, HTTPError } from '../utils/api'
import QuestionRenderer, { type ServerQuestion } from '../component/QuestionRenderer'
import { getTopicLabel } from '../i18n/strings'

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export default function LearnPage() {
  const { topic } = useParams<{ topic: string }>()
  const topicLabel = getTopicLabel(topic)
  const [questions, setQuestions] = useState<ServerQuestion[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [answered, setAnswered] = useState<Record<string, boolean | null>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!topic) return
    setIsLoading(true)
    api.get<ServerQuestion[]>(`/questions?topic=${topic}`)
      .then(qs => {
        setQuestions(shuffle(qs))
        setError('')
      })
      .catch((err: unknown) => {
        if (err instanceof HTTPError && err.status === 401) {
          setError('יש להתחבר כדי לראות שאלות')
        } else {
          setError('שגיאה בטעינת השאלות')
        }
      })
      .finally(() => setIsLoading(false))
  }, [topic])

  if (isLoading) {
    return <section className="page"><h1>טוען שאלות על {topicLabel}...</h1></section>
  }
  if (error) {
    return (
      <section className="page">
        <h1>שגיאה</h1>
        <p className="error">{error}</p>
        <Link className="btn" to="/login">התחברות</Link>
      </section>
    )
  }
  if (questions.length === 0) {
    return (
      <section className="page">
        <h1>אין שאלות עדיין</h1>
        <p>בקרוב יתווספו שאלות על {topicLabel}.</p>
        <Link className="btn" to="/topics">חזרה לנושאים</Link>
      </section>
    )
  }

  if (currentIdx >= questions.length) {
    return (
      <section className="page">
        <h1>סיימת! 🎉</h1>
        <p className="score">ענית נכון על {correctCount} מתוך {questions.length}</p>
        <Link className="btn primary" to="/topics">נושא אחר</Link>
      </section>
    )
  }

  const currentQuestion = questions[currentIdx]

  function handleAnswer(_answer: unknown, isCorrect: boolean | null) {
    setAnswered({ ...answered, [currentQuestion._id]: isCorrect })
    if (isCorrect) setCorrectCount(c => c + 1)
  }

  function handleNext() {
    setCurrentIdx(i => i + 1)
  }

  return (
    <section className="page">
      <div className="quiz-header">
        <span>שאלה {currentIdx + 1} מתוך {questions.length}</span>
        <span>נושא: {topicLabel}</span>
      </div>

      <QuestionRenderer
        key={currentQuestion._id}
        question={currentQuestion}
        onAnswer={handleAnswer}
      />

      {answered[currentQuestion._id] !== undefined && (
        <div className="cta-row">
          <button className="btn primary" onClick={handleNext}>
            {currentIdx + 1 === questions.length ? 'סיים' : 'שאלה הבאה'}
          </button>
        </div>
      )}
    </section>
  )
}
