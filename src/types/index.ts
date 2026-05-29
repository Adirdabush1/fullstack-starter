// ===== Topic & Question Type =====

export type Topic = 'react' | 'node' | 'typescript' | 'databases'

export type QuestionType =
  | 'multiple-choice'
  | 'fill-in-blanks'
  | 'skeleton-coding'
  | 'pseudo-to-syntax'

// ===== Base shared fields =====

interface BaseQuestion {
  id: string
  topic: Topic
  difficulty: 1 | 2 | 3
  prompt: string
  explanation?: string
}

// ===== Question variants =====

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice'
  options: string[]
  correctIndex: number
}

export interface FillInBlanksQuestion extends BaseQuestion {
  type: 'fill-in-blanks'
  codeTemplate: string
  blanks: { id: string; answer: string; hint?: string }[]
}

export interface SkeletonCodingQuestion extends BaseQuestion {
  type: 'skeleton-coding'
  skeleton: string
  solution: string
}

export interface PseudoToSyntaxQuestion extends BaseQuestion {
  type: 'pseudo-to-syntax'
  pseudoSteps: string[]
  expectedCode: string
}

// ===== The Discriminated Union =====

export type Question =
  | MultipleChoiceQuestion
  | FillInBlanksQuestion
  | SkeletonCodingQuestion
  | PseudoToSyntaxQuestion

// ===== Exam & Progress =====

export interface ExamSession {
  id: string
  topic: Topic
  startedAt: number
  durationSec: number
  questionIds: string[]
  answers: Record<string, unknown>
  score?: number
  finishedAt?: number
}

export interface UserProgress {
  topicsCompleted: Partial<Record<Topic, { correct: number; total: number }>>
  examHistory: ExamSession[]
  streak: number
}

// ===== Auth (לשלב 8) =====

export interface AuthUser {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
}
