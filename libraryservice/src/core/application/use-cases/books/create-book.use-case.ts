import { Injectable, ConflictException } from '@nestjs/common';
import { Book } from '../../../domain/entities/book.entity';
import { IBookRepository } from '../../../domain/repositories/book-repository.interface';
import { CreateBookDto } from '../../dto/create-book.dto';

@Injectable()
export class CreateBookUseCase {
  constructor(private readonly bookRepository: IBookRepository) {}

  async execute(createBookDto: CreateBookDto): Promise<Book> {
    const existingBook = await this.bookRepository.findByIsbn(createBookDto.isbn);
    
    if (existingBook) {
      throw new ConflictException('Book with this ISBN already exists');
    }

    const book = Book.create(createBookDto.title, createBookDto.author, createBookDto.isbn);
    return await this.bookRepository.create(book);
  }
}