import { useState } from 'react'

interface Props {
  question: {
    _id: string
    prompt: string
    keyPoints?: string[]
    sampleAnswer?: string
    explanation?: string
  }
  onAnswer: (answer: string, isCorrect: boolean | null) => void
}

type SelfRating = 'great' | 'partial' | 'review' | null

export default function Discussion({ question, onAnswer }: Props) {
  const [myAnswer, setMyAnswer] = useState('')
  const [showHints, setShowHints] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [selfRating, setSelfRating] = useState<SelfRating>(null)

  function handleReveal() {
    setRevealed(true)
    onAnswer(myAnswer, null)
  }

  function handleSelfRate(rating: SelfRating) {
    setSelfRating(rating)
  }

  return (
    <div className="question-block discussion-block">
      <div className="discussion-header">
        <span className="discussion-badge">שאלת ראיון פתוחה</span>
      </div>

      <p className="prompt">{question.prompt}</p>

      {!revealed && question.keyPoints && question.keyPoints.length > 0 && (
        <div className="hints-toggle">
          {!showHints ? (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowHints(true)}
            >
              💡 צריך רמז? הצג נקודות שכדאי להזכיר
            </button>
          ) : (
            <div className="key-points-box">
              <h4>נקודות מומלצות לכלול בתשובה:</h4>
              <ul>
                {question.keyPoints.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      <label className="discussion-label">
        התשובה שלך:
        <textarea
          value={myAnswer}
          onChange={(e) => setMyAnswer(e.target.value)}
          className="discussion-textarea"
          rows={8}
          placeholder="כתוב כאן את התשובה שלך כאילו אתה בראיון עבודה אמיתי. אין הקלדה נכונה/שגויה — המטרה היא לנסח מחשבה ברורה ולהתאמן."
          disabled={revealed}
        />
      </label>

      {!revealed && (
        <div className="cta-row">
          <button
            type="button"
            className="btn primary"
            onClick={handleReveal}
            disabled={myAnswer.trim().length < 10}
          >
            סיימתי - הצג תשובה מודל
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleReveal}
          >
            דלג והצג מיד
          </button>
        </div>
      )}

      {revealed && (
        <>
          {question.keyPoints && question.keyPoints.length > 0 && (
            <div className="key-points-box">
              <h4>📌 נקודות חובה (בדוק את עצמך - האם הזכרת אותן?)</h4>
              <ul>
                {question.keyPoints.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}

          {question.sampleAnswer && (
            <div className="sample-answer-box">
              <h4>✨ תשובה מודל:</h4>
              <p className="sample-answer-text">{question.sampleAnswer}</p>
            </div>
          )}

          {selfRating === null ? (
            <div className="self-rate-box">
              <h4>איך הייתה התשובה שלך?</h4>
              <div className="self-rate-buttons">
                <button onClick={() => handleSelfRate('great')} className="btn rate-great">
                  ✅ הצלחתי
                </button>
                <button onClick={() => handleSelfRate('partial')} className="btn rate-partial">
                  ⚠️ חלקית
                </button>
                <button onClick={() => handleSelfRate('review')} className="btn rate-review">
                  🔄 צריך לחזור
                </button>
              </div>
            </div>
          ) : (
            <div className={`self-rate-result rate-${selfRating}`}>
              {selfRating === 'great' && '🎉 מעולה! המשך כך'}
              {selfRating === 'partial' && '💪 קרוב — תחזור על השאלה הזו בעתיד'}
              {selfRating === 'review' && '📚 שמור בראש - כדאי לחזור על הנושא'}
            </div>
          )}

          {question.explanation && (
            <p className="explanation">💡 {question.explanation}</p>
          )}
        </>
      )}
    </div>
  )
}
