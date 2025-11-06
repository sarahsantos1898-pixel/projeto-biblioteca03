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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentBookUseCase = void 0;
const common_1 = require("@nestjs/common");
const book_repository_interface_1 = require("../../../domain/repositories/book.repository.interface");
const messaging_interface_1 = require("../../ports/messaging.interface");
let RentBookUseCase = class RentBookUseCase {
    bookRepository;
    messagingService;
    constructor(bookRepository, messagingService) {
        this.bookRepository = bookRepository;
        this.messagingService = messagingService;
    }
    async execute(request) {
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
        await this.messagingService.publish('book.rented', {
            bookId: book.id,
            bookTitle: book.title,
            userId: request.userId,
            rentedAt: book.rentedAt,
        });
        return { success: true, message: 'Book rented successfully' };
    }
};
exports.RentBookUseCase = RentBookUseCase;
exports.RentBookUseCase = RentBookUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof book_repository_interface_1.IBookRepository !== "undefined" && book_repository_interface_1.IBookRepository) === "function" ? _a : Object, typeof (_b = typeof messaging_interface_1.IMessagingService !== "undefined" && messaging_interface_1.IMessagingService) === "function" ? _b : Object])
], RentBookUseCase);
//# sourceMappingURL=rent-book.use-case.js.map