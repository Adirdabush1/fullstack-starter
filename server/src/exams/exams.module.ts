import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ExamSession } from './entities/exam-session.entity'
import { ExamsService } from './exams.service'
import { ExamsController } from './exams.controller'
import { QuestionsModule } from '../questions/questions.module'

@Module({
  imports: [TypeOrmModule.forFeature([ExamSession]), QuestionsModule],
  providers: [ExamsService],
  controllers: [ExamsController],
})
export class ExamsModule {}
