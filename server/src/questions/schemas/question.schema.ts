import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

export type Topic = 'react' | 'node' | 'typescript' | 'databases'
export type QuestionType =
  | 'multiple-choice'
  | 'fill-in-blanks'
  | 'skeleton-coding'
  | 'pseudo-to-syntax'
  | 'discussion'

export type QuestionDocument = HydratedDocument<Question>

@Schema({ collection: 'questions', timestamps: true })
export class Question {
  @Prop({ required: true, index: true })
  topic: Topic

  @Prop({ required: true, index: true })
  type: QuestionType

  @Prop({ required: true, min: 1, max: 3 })
  difficulty: number

  @Prop({ required: true })
  prompt: string

  @Prop()
  explanation?: string

  // Multiple choice
  @Prop({ type: [String] })
  options?: string[]

  @Prop()
  correctIndex?: number

  // Fill in blanks
  @Prop()
  codeTemplate?: string

  @Prop({ type: [{ id: String, answer: String, hint: String }] })
  blanks?: { id: string; answer: string; hint?: string }[]

  // Skeleton coding
  @Prop()
  skeleton?: string

  @Prop()
  solution?: string

  // Pseudo to syntax
  @Prop({ type: [String] })
  pseudoSteps?: string[]

  @Prop()
  expectedCode?: string

  // Discussion (open-ended interview questions)
  @Prop({ type: [String] })
  keyPoints?: string[]

  @Prop()
  sampleAnswer?: string
}

export const QuestionSchema = SchemaFactory.createForClass(Question)
