import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native'
import { useAuth } from '../auth/AuthContext'
import { HTTPError } from '../api/client'
import { colors, spacing, radius, text } from '../theme'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login } = useAuth()

  async function handleSubmit() {
    setError('')
    setSubmitting(true)
    try {
      await login(email, password)
    } catch (err) {
      if (err instanceof HTTPError && err.status === 401) setError('אימייל או סיסמה שגויים')
      else setError('שגיאת רשת — בדוק שהשרת רץ')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text style={text.h1}>התחברות</Text>

      <View style={styles.field}>
        <Text style={styles.label}>אימייל</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholderTextColor={colors.textMuted}
          editable={!submitting}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>סיסמה</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor={colors.textMuted}
          editable={!submitting}
        />
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.btn, styles.btnPrimary, submitting && styles.btnDisabled]}
        onPress={handleSubmit}
        disabled={submitting || !email || !password}
      >
        <Text style={styles.btnText}>{submitting ? 'מתחבר...' : 'התחבר'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.replace('Register')}>
        <Text style={styles.linkText}>אין לך חשבון? הירשם</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  field: {
    marginTop: spacing.md,
  },
  label: {
    color: colors.text,
    fontWeight: '500',
    marginBottom: spacing.xs,
    textAlign: 'right',
  },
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
  btn: {
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  btnPrimary: {
    backgroundColor: colors.primary,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  linkText: {
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
})
