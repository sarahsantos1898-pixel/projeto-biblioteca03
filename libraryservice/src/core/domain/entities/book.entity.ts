export class Book {
  constructor(
    public id: string,
    public title: string,
    public author: string,
    public isAvailable: boolean,
    public rentedBy?: string,
    public rentedAt?: Date,
  ) {}
}