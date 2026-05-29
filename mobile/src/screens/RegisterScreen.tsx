import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { useAuth } from '../auth/AuthContext'
import { HTTPError } from '../api/client'
import { colors, spacing, radius, text } from '../theme'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>

export default function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { register } = useAuth()

  async function handleSubmit() {
    setError('')
    if (name.length < 3) return setError('השם חייב להיות לפחות 3 תווים')
    if (password.length < 6) return setError('הסיסמה חייבת להיות לפחות 6 תווים')
    if (password !== confirmPassword) return setError('הסיסמאות לא תואמות')

    setSubmitting(true)
    try {
      await register(email, name, password)
    } catch (err) {
      if (err instanceof HTTPError && err.status === 409) setError('האימייל כבר רשום')
      else setError('שגיאה ברישום, נסה שוב')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={text.h1}>הרשמה</Text>

        <Field label="שם" value={name} onChange={setName} disabled={submitting} />
        <Field label="אימייל" value={email} onChange={setEmail} disabled={submitting} keyboardType="email-address" autoCapitalize="none" />
        <Field label="סיסמה" value={password} onChange={setPassword} disabled={submitting} secureTextEntry />
        <Field label="אימות סיסמה" value={confirmPassword} onChange={setConfirmPassword} disabled={submitting} secureTextEntry />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.btn, styles.btnPrimary, submitting && styles.btnDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.btnText}>{submitting ? 'נרשם...' : 'הירשם'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={styles.linkText}>יש לך חשבון? התחבר</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

function Field(props: any) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        style={styles.input}
        value={props.value}
        onChangeText={props.onChange}
        editable={!props.disabled}
        placeholderTextColor={colors.textMuted}
        keyboardType={props.keyboardType}
        autoCapitalize={props.autoCapitalize}
        secureTextEntry={props.secureTextEntry}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, justifyContent: 'center', flexGrow: 1 },
  field: { marginTop: spacing.md },
  label: { color: colors.text, fontWeight: '500', marginBottom: spacing.xs, textAlign: 'right' },
  input: {
    backgroundColor: colors.surface2,
    color: colors.text,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 16,
    textAlign: 'right',
  },
  error: {
    color: '#fed7d7',
    backgroundColor: 'rgba(229,62,62,0.15)',
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.md,
    textAlign: 'right',
  },
  btn: { padding: spacing.md, borderRadius: radius.md, alignItems: 'center', marginTop: spacing.lg },
  btnPrimary: { backgroundColor: colors.primary },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  linkText: { color: colors.primary, textAlign: 'center', marginTop: spacing.md },
})
