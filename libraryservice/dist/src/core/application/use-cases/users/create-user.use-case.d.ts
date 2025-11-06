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
export declare class CreateUserUseCase {
    private readonly userRepository;
    private readonly messagingService;
    constructor(userRepository: IUserRepository, messagingService: IMessagingService);
    execute(request: CreateUserRequest): Promise<CreateUserResponse>;
}
export {};
