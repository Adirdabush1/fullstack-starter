import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common'
import { QuestionsService } from './questions.service'
import { CreateQuestionDto } from './dto/create-question.dto'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Roles } from '../auth/decorators/roles.decorator'
import type { Topic, QuestionType } from './schemas/question.schema'

@Controller('questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Get()
  findAll(
    @Query('topic') topic?: Topic,
    @Query('type') type?: QuestionType,
  ) {
    return this.questionsService.findAll({ topic, type })
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.questionsService.findById(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  create(@Body() dto: CreateQuestionDto) {
    return this.questionsService.create(dto)
  }
}
