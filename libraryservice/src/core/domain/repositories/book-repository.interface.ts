import { Book } from '../entities/book.entity';

export interface IBookRepository {
  create(book: Book): Promise<Book>;
  findAll(): Promise<Book[]>;
  findById(id: string): Promise<Book | null>;
  update(book: Book): Promise<Book>;
  findByIsbn(isbn: string): Promise<Book | null>;
}