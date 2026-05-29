import { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { colors, spacing, radius } from '../../theme'

interface Props {
  question: {
    _id: string
    prompt: string
    options: string[]
    correctIndex?: number
    explanation?: string
  }
  onAnswer: (answer: number, isCorrect: boolean | null) => void
}

export default function MultipleChoiceM({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  function handleClick(idx: number) {
    if (submitted) return
    setSelected(idx)
    setSubmitted(true)
    const isCorrect = question.correctIndex !== undefined ? idx === question.correctIndex : null
    onAnswer(idx, isCorrect)
  }

  return (
    <View>
      <Text style={styles.prompt}>{question.prompt}</Text>
      {question.options.map((opt, idx) => {
        const isCorrectOpt = question.correctIndex === idx
        const showRight = submitted && isCorrectOpt
        const showWrong = submitted && selected === idx && !isCorrectOpt
        return (
          <TouchableOpacity
            key={idx}
            style={[styles.option, showRight && styles.optionRight, showWrong && styles.optionWrong]}
            onPress={() => handleClick(idx)}
            disabled={submitted}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        )
      })}
      {submitted && question.explanation && (
        <View style={styles.explanation}>
          <Text style={styles.explanationText}>💡 {question.explanation}</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  prompt: { fontSize: 17, color: colors.text, marginBottom: spacing.md, textAlign: 'right', lineHeight: 24 },
  option: {
    padding: spacing.md,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
  },
  optionRight: { backgroundColor: 'rgba(72,187,120,0.2)', borderColor: colors.success },
  optionWrong: { backgroundColor: 'rgba(229,62,62,0.2)', borderColor: colors.danger },
  optionText: { color: colors.text, fontSize: 16, textAlign: 'right' },
  explanation: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: 'rgba(100,108,255,0.1)',
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    borderRadius: radius.md,
  },
  explanationText: { color: colors.text, lineHeight: 22, textAlign: 'right' },
})
