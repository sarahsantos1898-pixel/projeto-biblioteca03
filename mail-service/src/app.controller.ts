import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { MailService } from './mail/mail.service';

@Controller()
export class AppController {
  constructor(private readonly mailService: MailService) {}

  @EventPattern('user.created')
  async handleUserCreated(@Payload() data: any) {
    console.log('Received user.created event:', data);
    await this.mailService.sendWelcomeEmail(data.email, data.name);
  }

  @EventPattern('book.rented')
  async handleBookRented(@Payload() data: any) {
    console.log('Received book.rented event:', data);
    await this.mailService.sendRentalConfirmation(
      data.userId,
      data.bookTitle,
      data.rentedAt,
    );
  }
}