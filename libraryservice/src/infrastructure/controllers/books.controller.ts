import { Controller, Post, Body, Get, Param, Put } from '@nestjs/common';
import { CreateBookUseCase } from 'src/core/application/use-cases/books/create-book.use-case';
import { RentBookUseCase } from 'src/core/application/use-cases/books/rent-book.use-case';
import { GetBooksUseCase } from 'src/core/application/use-cases/books/get-books.use-case.ts';

@Controller('books')
export class BooksController {
  constructor(
    private readonly createBookUseCase: CreateBookUseCase,
    private readonly rentBookUseCase: RentBookUseCase,
    private readonly getBooksUseCase: GetBooksUseCase,
  ) {}

  @Post()
  async create(@Body() body: { title: string; author: string }) {
    const result = await this.createBookUseCase.execute(body);
    return result.book;
  }

  @Get()
  async findAll() {
    const result = await this.getBooksUseCase.execute();
    return result.books;
  }

  @Put(':id/rent')
  async rent(@Param('id') bookId: string, @Body() body: { userId: string }) {
    const result = await this.rentBookUseCase.execute({
      bookId,
      userId: body.userId,
    });
    return result;
  }
}