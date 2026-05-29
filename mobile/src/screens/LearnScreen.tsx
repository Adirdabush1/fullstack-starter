import { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from 'react-native'
import { api } from '../api/client'
import QuestionRendererM, { type ServerQuestion } from '../components/QuestionRendererM'
import { colors, spacing, radius, text } from '../theme'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'Learn'>

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export default function LearnScreen({ route, navigation }: Props) {
  const { topic } = route.params
  const [questions, setQuestions] = useState<ServerQuestion[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [answered, setAnswered] = useState<Record<string, boolean | null>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setIsLoading(true)
    api.get<ServerQuestion[]>(`/questions?topic=${topic}`)
      .then(qs => {
        setQuestions(shuffle(qs))
        setError('')
      })
      .catch(() => setError('שגיאה בטעינת שאלות'))
      .finally(() => setIsLoading(false))
  }, [topic])

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ ...text.muted, marginTop: spacing.md }}>טוען שאלות...</Text>
      </View>
    )
  }
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>חזרה</Text>
        </TouchableOpacity>
      </View>
    )
  }
  if (questions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={text.body}>אין שאלות זמינות לנושא הזה</Text>
      </View>
    )
  }
  if (currentIdx >= questions.length) {
    return (
      <View style={styles.center}>
        <Text style={text.h1}>סיימת! 🎉</Text>
        <Text style={[text.body, { marginTop: spacing.md }]}>
          ענית נכון על {correctCount} מתוך {questions.length}
        </Text>
        <TouchableOpacity style={[styles.btn, { marginTop: spacing.lg }]} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>חזרה לנושאים</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const current = questions[currentIdx]

  function handleAnswer(_a: unknown, isCorrect: boolean | null) {
    setAnswered({ ...answered, [current._id]: isCorrect })
    if (isCorrect) setCorrectCount(c => c + 1)
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <View style={styles.header}>
        <Text style={text.muted}>שאלה {currentIdx + 1} מתוך {questions.length}</Text>
        <Text style={text.muted}>{topic}</Text>
      </View>

      <QuestionRendererM
        key={current._id}
        question={current}
        onAnswer={handleAnswer}
      />

      {answered[current._id] !== undefined && (
        <TouchableOpacity
          style={[styles.btn, styles.next]}
          onPress={() => setCurrentIdx(i => i + 1)}
        >
          <Text style={styles.btnText}>
            {currentIdx + 1 === questions.length ? 'סיים' : 'שאלה הבאה'}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xl * 2 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surface2,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.lg,
  },
  error: { color: '#fed7d7', backgroundColor: 'rgba(229,62,62,0.15)', padding: spacing.md, borderRadius: radius.md },
  btn: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: radius.md, alignItems: 'center' },
  next: { marginTop: spacing.lg },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
})
