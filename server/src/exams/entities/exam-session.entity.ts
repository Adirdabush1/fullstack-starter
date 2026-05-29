import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Index,
} from 'typeorm'
import { User } from '../../users/user.entity'

@Entity({ name: 'exam_sessions' })
export class ExamSession {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Index()
  @Column({ type: 'uuid' })
  userId: string

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User

  @Column({ type: 'varchar', length: 20 })
  topic: string

  @Column({ type: 'jsonb' })
  questionIds: string[]

  @Column({ type: 'jsonb', default: {} })
  answers: Record<string, unknown>

  @Column({ type: 'int', default: 1800 })
  durationSec: number

  @Column({ type: 'int', nullable: true })
  score: number | null

  @CreateDateColumn()
  startedAt: Date

  @Column({ type: 'timestamp', nullable: true })
  finishedAt: Date | null
}
