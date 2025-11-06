import { Injectable } from '@nestjs/common';
import { IBookRepository } from 'src/core/domain/repositories/book.repository.interface';
import { IMessagingService } from 'src/core/ports/messaging.interface';

interface RentBookRequest {
  bookId: string;
  userId: string;
}

interface RentBookResponse {
  success: boolean;
  message: string;
}

@Injectable()
export class RentBookUseCase {
  constructor(
    private readonly bookRepository: IBookRepository,
    private readonly messagingService: IMessagingService,
  ) {}

  async execute(request: RentBookRequest): Promise<RentBookResponse> {
    const book = await this.bookRepository.findById(request.bookId);
    
    if (!book) {
      return { success: false, message: 'Book not found' };
    }
    
    if (!book.isAvailable) {
      return { success: false, message: 'Book is not available' };
    }

    book.isAvailable = false;
    book.rentedBy = request.userId;
    book.rentedAt = new Date();

    await this.bookRepository.update(book);
    
    // Publicar evento para o Mail Service
    await this.messagingService.publish('book.rented', {
      bookId: book.id,
      bookTitle: book.title,
      userId: request.userId,
      rentedAt: book.rentedAt,
    });

    return { success: true, message: 'Book rented successfully' };
  }
}
