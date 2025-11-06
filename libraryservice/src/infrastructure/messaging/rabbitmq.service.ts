import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as amqp from 'amqplib';
import { IMessagingService } from '../../core/application/ports/messaging.interface';

@Injectable()
export class RabbitMQService implements IMessagingService, OnModuleInit, OnModuleDestroy {
  private connection: amqp.Connection;
  private channel: amqp.Channel;

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    await this.connection.close();
  }

  private async connect() {
    try {
      this.connection = await amqp.connect('amqp://localhost:5672');
      this.channel = await this.connection.createChannel();
      console.log('Connected to RabbitMQ');
    } catch (error) {
      console.error('Failed to connect to RabbitMQ:', error);
      setTimeout(() => this.connect(), 5000);
    }
  }

  async publish(exchange: string, message: any): Promise<void> {
    if (!this.channel) {
      throw new Error('RabbitMQ channel not available');
    }

    await this.channel.assertExchange(exchange, 'fanout', { durable: false });
    this.channel.publish(exchange, '', Buffer.from(JSON.stringify(message)));
    console.log(`Message published to ${exchange}:`, message);
  }
}