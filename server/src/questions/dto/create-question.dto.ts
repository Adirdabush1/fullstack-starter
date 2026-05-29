import { Type } from 'class-transformer'
import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'

const TOPICS = ['react', 'node', 'typescript', 'databases'] as const
const TYPES = [
  'multiple-choice',
  'fill-in-blanks',
  'skeleton-coding',
  'pseudo-to-syntax',
  'discussion',
] as const

class BlankDto {
  @IsString()
  id: string

  @IsString()
  answer: string

  @IsOptional()
  @IsString()
  hint?: string
}

export class CreateQuestionDto {
  @IsIn(TOPICS as unknown as string[])
  topic: typeof TOPICS[number]

  @IsIn(TYPES as unknown as string[])
  type: typeof TYPES[number]

  @IsInt()
  @Min(1)
  @Max(3)
  difficulty: number

  @IsString()
  prompt: string

  @IsOptional()
  @IsString()
  explanation?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  options?: string[]

  @IsOptional()
  @IsInt()
  correctIndex?: number

  @IsOptional()
  @IsString()
  codeTemplate?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlankDto)
  blanks?: BlankDto[]

  @IsOptional()
  @IsString()
  skeleton?: string

  @IsOptional()
  @IsString()
  solution?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  pseudoSteps?: string[]

  @IsOptional()
  @IsString()
  expectedCode?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  keyPoints?: string[]

  @IsOptional()
  @IsString()
  sampleAnswer?: string
}
