import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { useAuth } from '../auth/AuthContext'
import { colors, spacing, radius, text } from '../theme'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'Topics'>

const TOPICS = [
  { id: 'react',      label: 'React',           desc: 'Hooks, Components, State' },
  { id: 'node',       label: 'Node.js / Express', desc: 'REST, Middleware, Auth' },
  { id: 'typescript', label: 'TypeScript',      desc: 'Types, Generics' },
  { id: 'databases',  label: 'Databases',       desc: 'MongoDB, SQL' },
] as const

export default function TopicsScreen({ navigation }: Props) {
  const { user, logout } = useAuth()

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <View style={styles.header}>
        <Text style={text.h1}>בחר נושא</Text>
        <Text style={text.muted}>שלום {user?.name}</Text>
      </View>

      {TOPICS.map(t => (
        <View key={t.id} style={styles.card}>
          <Text style={styles.cardTitle}>{t.label}</Text>
          <Text style={styles.cardDesc}>{t.desc}</Text>
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.btn, styles.btnGhost]}
              onPress={() => navigation.navigate('Learn', { topic: t.id })}
            >
              <Text style={styles.btnGhostText}>למידה</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>התנתק</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg },
  header: { marginBottom: spacing.lg, alignItems: 'flex-end' },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardTitle: { ...text.h2, textAlign: 'right' },
  cardDesc: { ...text.muted, marginTop: spacing.xs, textAlign: 'right' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: spacing.md },
  btn: { padding: spacing.md, borderRadius: radius.md },
  btnGhost: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: 'rgba(100,108,255,0.1)',
  },
  btnGhostText: { color: colors.primary, fontWeight: '600' },
  logoutBtn: { marginTop: spacing.lg, padding: spacing.md, alignItems: 'center' },
  logoutText: { color: colors.danger, fontWeight: '500' },
})
