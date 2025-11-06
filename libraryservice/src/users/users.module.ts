import { Module } from '@nestjs/common';
import { UsersController } from '../infrastructure/controllers/users.controller';
import { CreateUserUseCase } from '../core/application/use-cases/users/create-user.use-case';
import { GetUsersUseCase } from '../core/application/use-cases/users/get-users.use-case';
import { InMemoryUserRepository } from '../infrastructure/repositories/in-memory-user.repository';
import { RabbitMQService } from '../infrastructure/messaging/rabbitmq.service';

@Module({
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    GetUsersUseCase,
    {
      provide: 'IUserRepository',
      useClass: InMemoryUserRepository,
    },
    {
      provide: 'IMessagingService',
      useClass: RabbitMQService,
    },
  ],
})
export class UsersModule {}