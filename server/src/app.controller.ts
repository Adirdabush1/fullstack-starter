import { Controller, Get } from '@nestjs/common'
import { InjectDataSource } from '@nestjs/typeorm'
import { DataSource } from 'typeorm'
import { InjectConnection } from '@nestjs/mongoose'
import { Connection } from 'mongoose'

@Controller()
export class AppController {
  constructor(
    @InjectDataSource() private readonly pg: DataSource,
    @InjectConnection() private readonly mongo: Connection,
  ) {}

  @Get()
  hello() {
    return { message: 'CodeMode Backend is running 🚀' }
  }

  @Get('health')
  async health() {
    const pgOk = this.pg.isInitialized
    const mongoOk = this.mongo.readyState === 1
    return {
      status: pgOk && mongoOk ? 'ok' : 'degraded',
      postgres: pgOk ? 'connected' : 'disconnected',
      mongo: mongoOk ? 'connected' : 'disconnected',
      uptime: process.uptime(),
    }
  }
}
