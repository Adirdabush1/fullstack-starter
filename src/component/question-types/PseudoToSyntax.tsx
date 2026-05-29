import { useState } from 'react'

interface Props {
  question: {
    _id: string
    prompt: string
    pseudoSteps: string[]
    expectedCode?: string
    explanation?: string
  }
  onAnswer: (answer: string, isCorrect: boolean | null) => void
}

function normalize(s: string): string {
  return s.replace(/\s+/g, ' ').trim().toLowerCase()
}

export default function PseudoToSyntax({ question, onAnswer }: Props) {
  const [code, setCode] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    const isCorrect = question.expectedCode
      ? normalize(code) === normalize(question.expectedCode)
      : null
    onAnswer(code, isCorrect)
  }

  const isCorrect = submitted && question.expectedCode
    ? normalize(code) === normalize(question.expectedCode)
    : null

  return (
    <div className="question-block">
      <p className="prompt">{question.prompt}</p>
      <div className="pseudo-split">
        <ol className="pseudo-steps">
          {question.pseudoSteps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
        <form onSubmit={handleSubmit} className="pseudo-editor-form">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`code-editor ${submitted ? (isCorrect ? 'code-correct' : 'code-wrong') : ''}`}
            rows={10}
            dir="ltr"
            spellCheck={false}
            placeholder="// כתוב את הקוד כאן..."
            disabled={submitted}
          />
          {!submitted && (
            <button type="submit" className="btn primary">שלח פתרון</button>
          )}
        </form>
      </div>

      {submitted && question.expectedCode && !isCorrect && (
        <div className="feedback-wrong">
          <h4>❌ הקוד שלך שונה מהמצופה. הנה הפתרון הנכון:</h4>
          <pre className="solution-code">{question.expectedCode}</pre>
          <p className="hint-text">💡 השווה צעד-צעד את הקוד שלך לפתרון. ייתכן שדילגת על import או על שורה מצעדי הפסאודו.</p>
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
