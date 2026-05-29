import { View, Text } from 'react-native'
import MultipleChoiceM from './question-types/MultipleChoiceM'
import DiscussionM from './question-types/DiscussionM'
import { colors, spacing } from '../theme'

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

export default function QuestionRendererM({ question, onAnswer }: Props) {
  switch (question.type) {
    case 'multiple-choice':
      return (
        <MultipleChoiceM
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
    case 'discussion':
      return (
        <DiscussionM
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
      return (
        <View style={{ padding: spacing.lg, backgroundColor: colors.surface }}>
          <Text style={{ color: colors.text, marginBottom: spacing.sm }}>
            {question.prompt}
          </Text>
          <Text style={{ color: colors.textMuted, fontStyle: 'italic' }}>
            סוג השאלה ({question.type}) זמין רק בגרסת ה-web.
          </Text>
        </View>
      )
  }
}
