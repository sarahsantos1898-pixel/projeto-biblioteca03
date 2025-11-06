"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
class Book {
    id;
    title;
    author;
    isAvailable;
    rentedBy;
    rentedAt;
    constructor(id, title, author, isAvailable, rentedBy, rentedAt) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.isAvailable = isAvailable;
        this.rentedBy = rentedBy;
        this.rentedAt = rentedAt;
    }
}
exports.Book = Book;
//# sourceMappingURL=book.entity.js.map