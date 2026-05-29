import MultipleChoice from './question-types/MultipleChoice'
import FillInBlanks from './question-types/FillInBlanks'
import SkeletonCoding from './question-types/SkeletonCoding'
import PseudoToSyntax from './question-types/PseudoToSyntax'
import Discussion from './question-types/Discussion'

export interface ServerQuestion {
  _id: string
  topic: string
  type: 'multiple-choice' | 'fill-in-blanks' | 'skeleton-coding' | 'pseudo-to-syntax' | 'discussion'
  difficulty: number
  prompt: string
  explanation?: string
  options?: string[]
  correctIndex?: number
  codeTemplate?: string
  blanks?: { id: string; answer?: string; hint?: string }[]
  skeleton?: string
  solution?: string
  pseudoSteps?: string[]
  expectedCode?: string
  keyPoints?: string[]
  sampleAnswer?: string
}

interface Props {
  question: ServerQuestion
  onAnswer: (answer: unknown, isCorrect: boolean | null) => void
}

export default function QuestionRenderer({ question, onAnswer }: Props) {
  switch (question.type) {
    case 'multiple-choice':
      return (
        <MultipleChoice
          question={{
            _id: question._id,
            prompt: question.prompt,
            options: question.options ?? [],
            correctIndex: question.correctIndex,
            explanation: question.explanation,
          }}
          onAnswer={onAnswer}
        />
      )
    case 'fill-in-blanks':
      return (
        <FillInBlanks
          question={{
            _id: question._id,
            prompt: question.prompt,
            codeTemplate: question.codeTemplate ?? '',
            blanks: question.blanks ?? [],
            explanation: question.explanation,
          }}
          onAnswer={onAnswer}
        />
      )
    case 'skeleton-coding':
      return (
        <SkeletonCoding
          question={{
            _id: question._id,
            prompt: question.prompt,
            skeleton: question.skeleton ?? '',
            solution: question.solution,
            explanation: question.explanation,
          }}
          onAnswer={onAnswer}
        />
      )
    case 'pseudo-to-syntax':
      return (
        <PseudoToSyntax
          question={{
            _id: question._id,
            prompt: question.prompt,
            pseudoSteps: question.pseudoSteps ?? [],
            expectedCode: question.expectedCode,
            explanation: question.explanation,
          }}
          onAnswer={onAnswer}
        />
      )
    case 'discussion':
      return (
        <Discussion
          question={{
            _id: question._id,
            prompt: question.prompt,
            keyPoints: question.keyPoints,
            sampleAnswer: question.sampleAnswer,
            explanation: question.explanation,
          }}
          onAnswer={onAnswer}
        />
      )
    default:
      return <p>סוג שאלה לא נתמך</p>
  }
}
