import { NestFactory } from '@nestjs/core'
import { Logger } from '@nestjs/common'
import { Model } from 'mongoose'
import { AppModule } from './app.module'
import { QuestionsService } from './questions/questions.service'
import { Question } from './questions/schemas/question.schema'
import seedData from './data/questions.seed.json'
import discussionData from './data/interview-discussion.seed.json'
import exercisesData from './data/exercises-fundamentals.seed.json'

async function bootstrap() {
  const logger = new Logger('Seed')
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] })

  try {
    const questionsService = app.get(QuestionsService)
    const questionModel: Model<Question> = app.get(`${Question.name}Model`)

    const existingCount = await questionModel.countDocuments()
    if (existingCount > 0) {
      logger.warn(`Found ${existingCount} questions in DB. Skipping seed.`)
      logger.warn(`To re-seed, run: docker exec codemode-mongo mongosh -u codemode -p codemode_dev_pw --authenticationDatabase admin codemode --eval "db.questions.drop()"`)
      return
    }

    const all = [...seedData, ...discussionData, ...exercisesData]
    logger.log(`Seeding ${all.length} questions (${seedData.length} technical + ${discussionData.length} discussion + ${exercisesData.length} exercises)...`)
    let created = 0
    for (const q of all) {
      await questionsService.create(q as any)
      created++
    }
    logger.log(`✅ Successfully seeded ${created} questions`)
  } catch (err) {
    logger.error('Seed failed:', err)
    process.exitCode = 1
  } finally {
    await app.close()
  }
}

bootstrap()
