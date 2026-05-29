import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { colors, spacing, radius } from '../../theme'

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

type Rating = 'great' | 'partial' | 'review' | null

export default function DiscussionM({ question, onAnswer }: Props) {
  const [myAnswer, setMyAnswer] = useState('')
  const [showHints, setShowHints] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [rating, setRating] = useState<Rating>(null)

  function reveal() {
    setRevealed(true)
    onAnswer(myAnswer, null)
  }

  return (
    <View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>שאלת ראיון פתוחה</Text>
      </View>

      <Text style={styles.prompt}>{question.prompt}</Text>

      {!revealed && question.keyPoints && question.keyPoints.length > 0 && (
        showHints ? (
          <View style={styles.hintBox}>
            <Text style={styles.hintTitle}>נקודות מומלצות:</Text>
            {question.keyPoints.map((p, i) => (
              <Text key={i} style={styles.hintItem}>• {p}</Text>
            ))}
          </View>
        ) : (
          <TouchableOpacity style={styles.ghostBtn} onPress={() => setShowHints(true)}>
            <Text style={styles.ghostBtnText}>💡 צריך רמז?</Text>
          </TouchableOpacity>
        )
      )}

      <Text style={styles.label}>התשובה שלך:</Text>
      <TextInput
        style={styles.textarea}
        value={myAnswer}
        onChangeText={setMyAnswer}
        multiline
        numberOfLines={6}
        placeholder="כתוב כאילו אתה בראיון..."
        placeholderTextColor={colors.textMuted}
        editable={!revealed}
        textAlignVertical="top"
      />

      {!revealed && (
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.btn, styles.primary, myAnswer.trim().length < 10 && styles.disabled]}
            onPress={reveal}
            disabled={myAnswer.trim().length < 10}
          >
            <Text style={styles.btnText}>סיימתי - הצג תשובה</Text>
          </TouchableOpacity>
        </View>
      )}

      {revealed && (
        <>
          {question.keyPoints && (
            <View style={styles.hintBox}>
              <Text style={styles.hintTitle}>📌 נקודות חובה:</Text>
              {question.keyPoints.map((p, i) => (
                <Text key={i} style={styles.hintItem}>• {p}</Text>
              ))}
            </View>
          )}

          {question.sampleAnswer && (
            <View style={styles.sampleBox}>
              <Text style={styles.sampleTitle}>✨ תשובה מודל:</Text>
              <Text style={styles.sampleText}>{question.sampleAnswer}</Text>
            </View>
          )}

          {rating === null ? (
            <View style={styles.rateBox}>
              <Text style={styles.rateTitle}>איך הייתה התשובה?</Text>
              <View style={styles.rateRow}>
                <RatingBtn label="✅ הצלחתי" onPress={() => setRating('great')} color={colors.success} />
                <RatingBtn label="⚠️ חלקית" onPress={() => setRating('partial')} color="#ed8936" />
                <RatingBtn label="🔄 לחזור" onPress={() => setRating('review')} color={colors.danger} />
              </View>
            </View>
          ) : (
            <Text style={styles.rateResult}>
              {rating === 'great' && '🎉 מעולה!'}
              {rating === 'partial' && '💪 קרוב, חזור על זה שוב'}
              {rating === 'review' && '📚 שמור בראש - לחזור על הנושא'}
            </Text>
          )}
        </>
      )}
    </View>
  )
}

function RatingBtn({ label, onPress, color }: { label: string; onPress: () => void; color: string }) {
  return (
    <TouchableOpacity
      style={[styles.rateBtn, { borderColor: color, backgroundColor: color + '22' }]}
      onPress={onPress}
    >
      <Text style={{ color: colors.text, fontWeight: '500' }}>{label}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', backgroundColor: colors.primary, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, marginBottom: spacing.md },
  badgeText: { color: '#fff', fontWeight: '600', fontSize: 12 },
  prompt: { fontSize: 18, color: colors.text, marginBottom: spacing.md, lineHeight: 26, textAlign: 'right' },
  ghostBtn: { padding: spacing.md, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.primary, borderRadius: radius.md, alignItems: 'center', marginVertical: spacing.md },
  ghostBtnText: { color: colors.primary, fontWeight: '500' },
  hintBox: { padding: spacing.md, backgroundColor: 'rgba(100,108,255,0.1)', borderLeftWidth: 3, borderLeftColor: colors.primary, borderRadius: radius.md, marginVertical: spacing.md },
  hintTitle: { color: colors.text, fontWeight: '600', marginBottom: spacing.sm, textAlign: 'right' },
  hintItem: { color: colors.text, lineHeight: 22, marginBottom: 4, textAlign: 'right' },
  label: { color: colors.text, fontWeight: '500', marginTop: spacing.md, marginBottom: spacing.sm, textAlign: 'right' },
  textarea: {
    backgroundColor: colors.surface2,
    color: colors.text,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 16,
    minHeight: 120,
    textAlign: 'right',
  },
  row: { flexDirection: 'row', marginTop: spacing.md },
  btn: { padding: spacing.md, borderRadius: radius.md, alignItems: 'center', flex: 1 },
  primary: { backgroundColor: colors.primary },
  disabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontWeight: '600' },
  sampleBox: { padding: spacing.md, backgroundColor: 'rgba(72,187,120,0.1)', borderLeftWidth: 3, borderLeftColor: colors.success, borderRadius: radius.md, marginTop: spacing.md },
  sampleTitle: { color: colors.text, fontWeight: '600', marginBottom: spacing.sm, textAlign: 'right' },
  sampleText: { color: colors.text, lineHeight: 24, textAlign: 'right' },
  rateBox: { marginTop: spacing.md, padding: spacing.md, backgroundColor: colors.bg, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  rateTitle: { color: colors.text, fontWeight: '600', textAlign: 'center', marginBottom: spacing.md },
  rateRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  rateBtn: { flex: 1, padding: spacing.sm, borderRadius: radius.md, borderWidth: 1, alignItems: 'center' },
  rateResult: { marginTop: spacing.md, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface, textAlign: 'center', color: colors.text, fontSize: 16, fontWeight: '500' },
})
