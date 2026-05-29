import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator'

const TOPICS = ['react', 'node', 'typescript', 'databases'] as const

export class CreateExamDto {
  @IsIn(TOPICS as unknown as string[])
  topic: typeof TOPICS[number]

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  questionCount?: number

  @IsOptional()
  @IsInt()
  @Min(60)
  @Max(7200)
  durationSec?: number
}
