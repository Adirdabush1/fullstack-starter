import { useState } from 'react'

interface Props {
  question: {
    _id: string
    prompt: string
    options: string[]
    correctIndex?: number
    explanation?: string
  }
  onAnswer: (answer: number, isCorrect: boolean | null) => void
  showAnswer?: boolean
}

export default function MultipleChoice({ question, onAnswer, showAnswer = true }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  function handleClick(idx: number) {
    if (submitted) return
    setSelected(idx)
    setSubmitted(true)
    const isCorrect = showAnswer && question.correctIndex !== undefined
      ? idx === question.correctIndex
      : null
    onAnswer(idx, isCorrect)
  }

  return (
    <div className="question-block">
      <p className="prompt">{question.prompt}</p>
      <div className="mc-options">
        {question.options.map((opt, idx) => {
          const isSelected = selected === idx
          const isCorrect = showAnswer && question.correctIndex === idx
          const showWrong = submitted && isSelected && !isCorrect
          const showRight = submitted && showAnswer && isCorrect
          return (
            <button
              key={idx}
              onClick={() => handleClick(idx)}
              disabled={submitted}
              className={`mc-option ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {submitted && question.explanation && (
        <p className="explanation">💡 {question.explanation}</p>
      )}
    </div>
  )
}
