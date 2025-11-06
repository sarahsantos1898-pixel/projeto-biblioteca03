import { Injectable } from '@nestjs/common';
import { Book } from '../../core/domain/entities/book.entity';
import { IBookRepository } from '../../core/domain/repositories/book-repository.interface';

@Injectable()
export class InMemoryBookRepository implements IBookRepository {
  private books: Book[] = [];

  async create(book: Book): Promise<Book> {
    this.books.push(book);
    return book;
  }

  async findAll(): Promise<Book[]> {
    return this.books;
  }

  async findById(id: string): Promise<Book | null> {
    return this.books.find(book => book.id === id) || null;
  }

  async update(book: Book): Promise<Book> {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index !== -1) {
      this.books[index] = book;
    }
    return book;
  }

  async findByIsbn(isbn: string): Promise<Book | null> {
    return this.books.find(book => book.isbn === isbn) || null;
  }
}