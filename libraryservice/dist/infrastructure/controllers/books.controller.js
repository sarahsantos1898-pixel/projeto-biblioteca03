"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksController = void 0;
const common_1 = require("@nestjs/common");
const create_book_use_case_1 = require("../../core/application/use-cases/books/create-book.use-case");
const rent_book_use_case_1 = require("../../core/application/use-cases/books/rent-book.use-case");
const get_books_use_case_1 = require("../../core/application/use-cases/books/get-books.use-case");
let BooksController = class BooksController {
    createBookUseCase;
    rentBookUseCase;
    getBooksUseCase;
    constructor(createBookUseCase, rentBookUseCase, getBooksUseCase) {
        this.createBookUseCase = createBookUseCase;
        this.rentBookUseCase = rentBookUseCase;
        this.getBooksUseCase = getBooksUseCase;
    }
    async create(body) {
        const result = await this.createBookUseCase.execute(body);
        return result.book;
    }
    async findAll() {
        const result = await this.getBooksUseCase.execute();
        return result.books;
    }
    async rent(bookId, body) {
        const result = await this.rentBookUseCase.execute({
            bookId,
            userId: body.userId,
        });
        return result;
    }
};
exports.BooksController = BooksController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "findAll", null);
__decorate([
    (0, common_1.Put)(':id/rent'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "rent", null);
exports.BooksController = BooksController = __decorate([
    (0, common_1.Controller)('books'),
    __metadata("design:paramtypes", [typeof (_a = typeof create_book_use_case_1.CreateBookUseCase !== "undefined" && create_book_use_case_1.CreateBookUseCase) === "function" ? _a : Object, typeof (_b = typeof rent_book_use_case_1.RentBookUseCase !== "undefined" && rent_book_use_case_1.RentBookUseCase) === "function" ? _b : Object, typeof (_c = typeof get_books_use_case_1.GetBooksUseCase !== "undefined" && get_books_use_case_1.GetBooksUseCase) === "function" ? _c : Object])
], BooksController);
//# sourceMappingURL=books.controller.js.map