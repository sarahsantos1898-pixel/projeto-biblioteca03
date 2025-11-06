export declare class Book {
    id: string;
    title: string;
    author: string;
    isAvailable: boolean;
    rentedBy?: string | undefined;
    rentedAt?: Date | undefined;
    constructor(id: string, title: string, author: string, isAvailable: boolean, rentedBy?: string | undefined, rentedAt?: Date | undefined);
}
