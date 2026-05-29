import { Injectable, NotFoundException, ConflictException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User, UserRole } from './user.entity'

export interface CreateUserParams {
  email: string
  name: string
  hashedPassword: string
  role?: UserRole
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { email: email.toLowerCase() } })
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepo.findOne({ where: { id } })
    if (!user) {
      throw new NotFoundException(`User ${id} not found`)
    }
    return user
  }

  async create(params: CreateUserParams): Promise<User> {
    const normalizedEmail = params.email.toLowerCase().trim()

    const existing = await this.findByEmail(normalizedEmail)
    if (existing) {
      throw new ConflictException('Email already registered')
    }

    const user = this.usersRepo.create({
      email: normalizedEmail,
      name: params.name.trim(),
      password: params.hashedPassword,
      role: params.role ?? 'user',
    })
    return this.usersRepo.save(user)
  }
}
