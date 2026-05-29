import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Question, QuestionDocument, Topic, QuestionType } from './schemas/question.schema'
import { CreateQuestionDto } from './dto/create-question.dto'

export interface QuestionsFilter {
  topic?: Topic
  type?: QuestionType
}

@Injectable()
export class QuestionsService {
  constructor(
    @InjectModel(Question.name) private readonly questionModel: Model<QuestionDocument>,
  ) {}

  async findAll(filter: QuestionsFilter = {}): Promise<QuestionDocument[]> {
    const query: Record<string, unknown> = {}
    if (filter.topic) query.topic = filter.topic
    if (filter.type) query.type = filter.type
    return this.questionModel.find(query).exec()
  }

  async findById(id: string): Promise<QuestionDocument> {
    const question = await this.questionModel.findById(id).exec()
    if (!question) {
      throw new NotFoundException(`Question ${id} not found`)
    }
    return question
  }

  async findRandomForExam(topic: Topic, count: number): Promise<QuestionDocument[]> {
    return this.questionModel.aggregate([
      { $match: { topic } },
      { $sample: { size: count } },
    ]).exec()
  }

  async create(dto: CreateQuestionDto): Promise<QuestionDocument> {
    const question = new this.questionModel(dto)
    return question.save()
  }
}
