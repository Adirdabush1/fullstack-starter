import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { ExamSession } from './entities/exam-session.entity'
import { QuestionsService } from '../questions/questions.service'
import { QuestionDocument, Topic } from '../questions/schemas/question.schema'
import { CreateExamDto } from './dto/create-exam.dto'

const DEFAULT_QUESTION_COUNT = 10
const DEFAULT_DURATION_SEC = 1800

@Injectable()
export class ExamsService {
  constructor(
    @InjectRepository(ExamSession) private readonly examRepo: Repository<ExamSession>,
    private readonly questionsService: QuestionsService,
  ) {}

  async create(userId: string, dto: CreateExamDto) {
    const count = dto.questionCount ?? DEFAULT_QUESTION_COUNT
    const duration = dto.durationSec ?? DEFAULT_DURATION_SEC

    const questions = await this.questionsService.findRandomForExam(dto.topic as Topic, count)
    if (questions.length === 0) {
      throw new BadRequestException(`No questions available for topic "${dto.topic}"`)
    }

    const session = this.examRepo.create({
      userId,
      topic: dto.topic,
      questionIds: questions.map(q => String(q._id)),
      answers: {},
      durationSec: duration,
      score: null,
      finishedAt: null,
    })
    const saved = await this.examRepo.save(session)

    return {
      session: saved,
      questions: questions.map(stripQuestionAnswer),
    }
  }

  async submit(sessionId: string, userId: string, answers: Record<string, unknown>) {
    const session = await this.findOneOwned(sessionId, userId)
    if (session.finishedAt) {
      throw new BadRequestException('Exam already submitted')
    }

    const questions = await Promise.all(
      session.questionIds.map(id => this.questionsService.findById(id)),
    )

    let correctCount = 0
    for (const q of questions) {
      const userAnswer = answers[String(q._id)]
      if (gradeAnswer(q, userAnswer)) correctCount++
    }

    session.answers = answers
    session.score = Math.round((correctCount / questions.length) * 100)
    session.finishedAt = new Date()
    return this.examRepo.save(session)
  }

  async findByUser(userId: string) {
    return this.examRepo.find({
      where: { userId },
      order: { startedAt: 'DESC' },
    })
  }

  async findOneOwned(sessionId: string, userId: string): Promise<ExamSession> {
    const session = await this.examRepo.findOne({ where: { id: sessionId } })
    if (!session) {
      throw new NotFoundException(`Exam session ${sessionId} not found`)
    }
    if (session.userId !== userId) {
      throw new ForbiddenException('You do not own this exam session')
    }
    return session
  }
}

function stripQuestionAnswer(q: QuestionDocument | Record<string, unknown>): Record<string, unknown> {
  const raw: Record<string, unknown> =
    typeof (q as QuestionDocument).toObject === 'function'
      ? ((q as QuestionDocument).toObject() as unknown as Record<string, unknown>)
      : { ...(q as Record<string, unknown>) }
  delete raw.correctIndex
  delete raw.solution
  delete raw.expectedCode
  if (Array.isArray(raw.blanks)) {
    raw.blanks = (raw.blanks as { id: string }[]).map(b => ({ id: b.id }))
  }
  return raw
}

function gradeAnswer(q: QuestionDocument, userAnswer: unknown): boolean {
  switch (q.type) {
    case 'multiple-choice':
      return typeof userAnswer === 'number' && userAnswer === q.correctIndex

    case 'fill-in-blanks': {
      if (!q.blanks || !userAnswer || typeof userAnswer !== 'object') return false
      const blanksAnswer = userAnswer as Record<string, string>
      return q.blanks.every(b => normalize(blanksAnswer[b.id]) === normalize(b.answer))
    }

    case 'skeleton-coding':
      return typeof userAnswer === 'string' && normalize(userAnswer) === normalize(q.solution ?? '')

    case 'pseudo-to-syntax':
      return typeof userAnswer === 'string' && normalize(userAnswer) === normalize(q.expectedCode ?? '')

    default:
      return false
  }
}

function normalize(s: string | undefined): string {
  if (!s) return ''
  return s.replace(/\s+/g, ' ').trim().toLowerCase()
}
