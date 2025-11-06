import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    // Configuração para Brevo (Sendinblue)
    this.transporter = nodemailer.createTransport({
      host: 'smtp-relay.brevo.com',
      port: 587,
      auth: {
        user: 'your-brevo-email@domain.com', // Substitua pelo seu email do Brevo
        pass: 'your-brevo-password', // Substitua pela sua senha do Brevo
      },
    });
  }

  async sendWelcomeEmail(email: string, name: string): Promise<void> {
    const mailOptions = {
      from: 'noreply@library.com',
      to: email,
      subject: 'Welcome to Our Library!',
      html: `
        <h1>Welcome, ${name}!</h1>
        <p>Thank you for registering in our library system.</p>
        <p>We hope you enjoy our book collection!</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`Welcome email sent to ${email}`);
    } catch (error) {
      console.error('Error sending welcome email:', error);
    }
  }

  async sendRentalConfirmation(
    userId: string,
    bookTitle: string,
    rentedAt: Date,
  ): Promise<void> {
    // Em produção, você buscaria o email do usuário pelo ID
    const userEmail = 'user@example.com'; // Simulado

    const mailOptions = {
      from: 'noreply@library.com',
      to: userEmail,
      subject: 'Book Rental Confirmation',
      html: `
        <h1>Book Rental Confirmed!</h1>
        <p>You have successfully rented the book: <strong>${bookTitle}</strong></p>
        <p>Rental date: ${new Date(rentedAt).toLocaleDateString()}</p>
        <p>Please return the book within 14 days.</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`Rental confirmation sent for book: ${bookTitle}`);
    } catch (error) {
      console.error('Error sending rental confirmation:', error);
    }
  }
}