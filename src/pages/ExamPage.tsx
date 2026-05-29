import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api, HTTPError } from '../utils/api'
import { useAuth } from '../hooks/useAuth'
import QuestionRenderer, { type ServerQuestion } from '../component/QuestionRenderer'
import { getTopicLabel } from '../i18n/strings'

interface ExamCreateResponse {
  session: { id: string; durationSec: number }
  questions: ServerQuestion[]
}

interface ExamSubmitResponse {
  id: string
  topic: string
  score: number
  finishedAt: string
}

export default function ExamPage() {
  const { topic } = useParams<{ topic: string }>()
  const { user, isLoading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [sessionId, setSessionId] = useState<string | null>(null)
  const [questions, setQuestions] = useState<ServerQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, unknown>>({})
  const [currentIdx, setCurrentIdx] = useState(0)
  const [remainingSec, setRemainingSec] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const submittedRef = useRef(false)

  // Create exam session on mount
  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setError('יש להתחבר כדי להתחיל מבחן')
      setIsLoading(false)
      return
    }
    if (!topic) return

    api.post<ExamCreateResponse>('/exams', { topic, questionCount: 10, durationSec: 1800 })
      .then(res => {
        setSessionId(res.session.id)
        setQuestions(res.questions)
        setRemainingSec(res.session.durationSec)
      })
      .catch((err: unknown) => {
        if (err instanceof HTTPError && err.status === 400) {
          setError('אין שאלות זמינות לנושא הזה')
        } else {
          setError('שגיאה ביצירת המבחן')
        }
      })
      .finally(() => setIsLoading(false))
  }, [topic, user, authLoading])

  // Timer
  useEffect(() => {
    if (!sessionId || remainingSec <= 0) return
    const interval = setInterval(() => {
      setRemainingSec(s => Math.max(0, s - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [sessionId, remainingSec])

  // Auto-submit on timer end
  useEffect(() => {
    if (remainingSec === 0 && sessionId && !submittedRef.current && questions.length > 0) {
      submitExam(answers)
    }
  }, [remainingSec, sessionId, questions.length])

  async function submitExam(finalAnswers: Record<string, unknown>) {
    if (!sessionId || submittedRef.current) return
    submittedRef.current = true
    try {
      const result = await api.post<ExamSubmitResponse>(`/exams/${sessionId}/submit`, {
        answers: finalAnswers,
      })
      navigate('/results', {
        state: {
          score: result.score,
          total: 100,
          topic: result.topic,
          examId: result.id,
        },
      })
    } catch {
      setError('שגיאה בשליחת המבחן')
      submittedRef.current = false
    }
  }

  function handleAnswer(answer: unknown) {
    const newAnswers = { ...answers, [questions[currentIdx]._id]: answer }
    setAnswers(newAnswers)

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(i => i + 1)
    } else {
      submitExam(newAnswers)
    }
  }

  if (authLoading || isLoading) {
    return <section className="page"><h1>טוען מבחן...</h1></section>
  }
  if (error) {
    return (
      <section className="page">
        <h1>שגיאה</h1>
        <p className="error">{error}</p>
        <Link className="btn" to={user ? '/topics' : '/login'}>{user ? 'חזרה' : 'התחברות'}</Link>
      </section>
    )
  }
  if (questions.length === 0) {
    return <section className="page"><h1>אין שאלות זמינות</h1></section>
  }

  const minutes = Math.floor(remainingSec / 60)
  const seconds = remainingSec % 60
  const timerWarning = remainingSec <= 120

  return (
    <section className="page">
      <div className="quiz-header">
        <span>מבחן — {getTopicLabel(topic)}</span>
        <span>שאלה {currentIdx + 1} מתוך {questions.length}</span>
        <span className={`timer ${timerWarning ? 'timer-warning' : ''}`}>
          ⏱ {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </div>

      <QuestionRenderer
        key={questions[currentIdx]._id}
        question={questions[currentIdx]}
        onAnswer={handleAnswer}
      />
    </section>
  )
}
