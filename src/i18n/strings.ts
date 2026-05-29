// =============================================================
// Minimal Hebrew strings dictionary.
// Centralizes any UI string that previously mixed Hebrew + a
// dynamic English value (topic id, etc.), plus topic metadata.
// All other inline Hebrew strings remain in their components.
// =============================================================

export type TopicId = 'react' | 'node' | 'typescript' | 'databases'

export const TOPIC_IDS: readonly TopicId[] = [
  'react',
  'node',
  'typescript',
  'databases',
] as const

// Display labels. Tech proper nouns (React/Node.js/TypeScript) stay
// in their canonical form — they are not "English UI text", they're
// brand names. The Hebrew label for "databases" replaces the English id.
export const topicLabels: Record<TopicId, string> = {
  react: 'React',
  node: 'Node.js',
  typescript: 'TypeScript',
  databases: 'בסיסי נתונים',
}

export const topicDescriptions: Record<TopicId, string> = {
  react: 'הוקים, קומפוננטות וניהול state',
  node: 'REST API, Middleware ושרתי Node',
  typescript: 'טיפוסים, Generics וטיפוסי עזר',
  databases: 'MongoDB, SQL וסכמות נתונים',
}

export function getTopicLabel(id: string | undefined): string {
  if (!id) return ''
  return (topicLabels as Record<string, string>)[id] ?? id
}
