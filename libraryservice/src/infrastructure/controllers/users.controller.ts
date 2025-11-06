import { Controller, Post, Body, Get } from '@nestjs/common';
import { CreateUserUseCase } from '../../core/application/use-cases/users/create-user.use-case';
import { GetUsersUseCase } from '../../core/application/use-cases/users/get-users.use-case';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUsersUseCase: GetUsersUseCase,
  ) {}

  @Post()
  async create(@Body() body: { name: string; email: string }) {
    const result = await this.createUserUseCase.execute(body);
    return result.user;
  }

  @Get()
  async findAll() {
    const result = await this.getUsersUseCase.execute();
    return result.users;
  }
}