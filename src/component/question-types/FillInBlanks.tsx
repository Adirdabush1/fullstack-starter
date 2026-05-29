import { useState } from 'react'

interface Blank {
  id: string
  answer?: string
  hint?: string
}

interface Props {
  question: {
    _id: string
    prompt: string
    codeTemplate: string
    blanks: Blank[]
    explanation?: string
  }
  onAnswer: (answers: Record<string, string>, isCorrect: boolean | null) => void
}

function normalize(s: string): string {
  return s.replace(/\s+/g, ' ').trim().toLowerCase()
}

export default function FillInBlanks({ question, onAnswer }: Props) {
  const initial: Record<string, string> = {}
  question.blanks.forEach(b => { initial[b.id] = '' })
  const [answers, setAnswers] = useState(initial)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)

    // אם יש לנו את התשובות הנכונות - בודקים כל blank
    const hasAnswers = question.blanks.every(b => b.answer !== undefined)
    let isCorrect: boolean | null = null
    if (hasAnswers) {
      isCorrect = question.blanks.every(b => normalize(answers[b.id] ?? '') === normalize(b.answer!))
    }
    onAnswer(answers, isCorrect)
  }

  // פיצול ה-template לחלקים
  const parts: Array<{ type: 'text', value: string } | { type: 'blank', id: string }> = []
  const regex = /\{\{(blank_\w+)\}\}/g
  let lastIndex = 0
  let match
  while ((match = regex.exec(question.codeTemplate)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: question.codeTemplate.slice(lastIndex, match.index) })
    }
    parts.push({ type: 'blank', id: match[1] })
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < question.codeTemplate.length) {
    parts.push({ type: 'text', value: question.codeTemplate.slice(lastIndex) })
  }

  function blankClass(blankId: string): string {
    if (!submitted) return 'blank-input'
    const blank = question.blanks.find(b => b.id === blankId)
    if (!blank?.answer) return 'blank-input'
    const isRight = normalize(answers[blankId] ?? '') === normalize(blank.answer)
    return `blank-input ${isRight ? 'blank-correct' : 'blank-wrong'}`
  }

  const wrongBlanks = submitted
    ? question.blanks.filter(b => b.answer && normalize(answers[b.id] ?? '') !== normalize(b.answer))
    : []

  return (
    <div className="question-block">
      <p className="prompt">{question.prompt}</p>
      <form onSubmit={handleSubmit}>
        <pre className="code-template">
          {parts.map((p, i) => p.type === 'text' ? (
            <span key={i}>{p.value}</span>
          ) : (
            <input
              key={i}
              type="text"
              value={answers[p.id] ?? ''}
              onChange={(e) => setAnswers({ ...answers, [p.id]: e.target.value })}
              className={blankClass(p.id)}
              placeholder={question.blanks.find(b => b.id === p.id)?.hint ?? '?'}
              disabled={submitted}
            />
          ))}
        </pre>
        {!submitted && (
          <button type="submit" className="btn primary">בדוק</button>
        )}
      </form>

      {submitted && wrongBlanks.length > 0 && (
        <div className="feedback-wrong">
          <h4>❌ טעויות:</h4>
          <ul>
            {wrongBlanks.map(b => (
              <li key={b.id}>
                במקום <code className="user-wrong">{answers[b.id] || '(ריק)'}</code>{' '}
                — התשובה הנכונה: <code className="correct-answer">{b.answer}</code>
              </li>
            ))}
          </ul>
        </div>
      )}

      {submitted && wrongBlanks.length === 0 && question.blanks.every(b => b.answer) && (
        <p className="feedback-right">✅ מצוין! כל החללים נכונים.</p>
      )}

      {submitted && question.explanation && (
        <p className="explanation">💡 {question.explanation}</p>
      )}
    </div>
  )
}
