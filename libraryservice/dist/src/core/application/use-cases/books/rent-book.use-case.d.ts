import { IBookRepository } from '../../../domain/repositories/book.repository.interface';
import { IMessagingService } from '../../ports/messaging.interface';
interface RentBookRequest {
    bookId: string;
    userId: string;
}
interface RentBookResponse {
    success: boolean;
    message: string;
}
export declare class RentBookUseCase {
    private readonly bookRepository;
    private readonly messagingService;
    constructor(bookRepository: IBookRepository, messagingService: IMessagingService);
    execute(request: RentBookRequest): Promise<RentBookResponse>;
}
export {};
