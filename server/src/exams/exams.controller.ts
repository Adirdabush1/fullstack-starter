import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common'
import { ExamsService } from './exams.service'
import { CreateExamDto } from './dto/create-exam.dto'
import { SubmitExamDto } from './dto/submit-exam.dto'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { CurrentUser, type CurrentUserPayload } from '../auth/decorators/current-user.decorator'

@UseGuards(JwtAuthGuard)
@Controller('exams')
export class ExamsController {
  constructor(private readonly examsService: ExamsService) {}

  @Post()
  create(@CurrentUser() user: CurrentUserPayload, @Body() dto: CreateExamDto) {
    return this.examsService.create(user.id, dto)
  }

  @Post(':id/submit')
  submit(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: SubmitExamDto,
  ) {
    return this.examsService.submit(id, user.id, dto.answers)
  }

  @Get()
  myHistory(@CurrentUser() user: CurrentUserPayload) {
    return this.examsService.findByUser(user.id)
  }

  @Get(':id')
  getOne(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.examsService.findOneOwned(id, user.id)
  }
}
