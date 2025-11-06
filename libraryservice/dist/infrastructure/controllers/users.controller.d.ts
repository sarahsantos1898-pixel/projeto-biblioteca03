import { CreateUserUseCase } from '../../core/application/use-cases/users/create-user.use-case';
import { GetUsersUseCase } from '../../core/application/use-cases/users/get-users.use-case';
export declare class UsersController {
    private readonly createUserUseCase;
    private readonly getUsersUseCase;
    constructor(createUserUseCase: CreateUserUseCase, getUsersUseCase: GetUsersUseCase);
    create(body: {
        name: string;
        email: string;
    }): Promise<any>;
    findAll(): Promise<any>;
}
