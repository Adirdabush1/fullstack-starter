import { useState } from 'react'

interface Props {
  question: {
    _id: string
    prompt: string
    skeleton: string
    solution?: string
    explanation?: string
  }
  onAnswer: (answer: string, isCorrect: boolean | null) => void
}

function normalize(s: string): string {
  return s.replace(/\s+/g, ' ').trim().toLowerCase()
}

export default function SkeletonCoding({ question, onAnswer }: Props) {
  const [code, setCode] = useState(question.skeleton)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    const isCorrect = question.solution
      ? normalize(code) === normalize(question.solution)
      : null
    onAnswer(code, isCorrect)
  }

  const isCorrect = submitted && question.solution
    ? normalize(code) === normalize(question.solution)
    : null

  return (
    <div className="question-block">
      <p className="prompt">{question.prompt}</p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className={`code-editor ${submitted ? (isCorrect ? 'code-correct' : 'code-wrong') : ''}`}
          rows={Math.max(8, code.split('\n').length + 1)}
          dir="ltr"
          spellCheck={false}
          disabled={submitted}
        />
        {!submitted && (
          <button type="submit" className="btn primary">שלח פתרון</button>
        )}
      </form>

      {submitted && question.solution && !isCorrect && (
        <div className="feedback-wrong">
          <h4>❌ הפתרון שלך שונה מהמצופה. הנה התשובה הנכונה:</h4>
          <pre className="solution-code">{question.solution}</pre>
          <p className="hint-text">💡 בדוק חזרה את הקוד שלך מול הפתרון. שים לב לרווחים, מילים שמורות, וסדר הפעולות.</p>
        </div>
      )}

      {submitted && isCorrect && (
        <p className="feedback-right">✅ פתרון נכון!</p>
      )}

      {submitted && question.explanation && (
        <p className="explanation">💡 {question.explanation}</p>
      )}
    </div>
  )
}
