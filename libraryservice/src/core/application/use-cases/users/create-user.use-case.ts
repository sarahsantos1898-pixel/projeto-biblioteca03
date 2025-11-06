import { Injectable } from '@nestjs/common';
import { User } from '../../../domain/entities/user.entity';
import { IUserRepository } from '../../../domain/repositories/user.repository.interface';
import { IMessagingService } from '../../ports/messaging.interface';

interface CreateUserRequest {
  name: string;
  email: string;
}

interface CreateUserResponse {
  user: User;
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly messagingService: IMessagingService,
  ) {}

  async execute(request: CreateUserRequest): Promise<CreateUserResponse> {
    const user = new User(
      Date.now().toString(), // ID simples para exemplo
      request.name,
      request.email,
      new Date(),
    );

    await this.userRepository.create(user);
    
    // Publicar evento para o Mail Service
    await this.messagingService.publish('user.created', {
      userId: user.id,
      name: user.name,
      email: user.email,
    });

    return { user };
  }
}