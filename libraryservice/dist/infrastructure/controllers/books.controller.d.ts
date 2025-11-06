import { CreateBookUseCase } from '../../core/application/use-cases/books/create-book.use-case';
import { RentBookUseCase } from '../../core/application/use-cases/books/rent-book.use-case';
import { GetBooksUseCase } from '../../core/application/use-cases/books/get-books.use-case';
export declare class BooksController {
    private readonly createBookUseCase;
    private readonly rentBookUseCase;
    private readonly getBooksUseCase;
    constructor(createBookUseCase: CreateBookUseCase, rentBookUseCase: RentBookUseCase, getBooksUseCase: GetBooksUseCase);
    create(body: {
        title: string;
        author: string;
    }): Promise<any>;
    findAll(): Promise<any>;
    rent(bookId: string, body: {
        userId: string;
    }): Promise<any>;
}
