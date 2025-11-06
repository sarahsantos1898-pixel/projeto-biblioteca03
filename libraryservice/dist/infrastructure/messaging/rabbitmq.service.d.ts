import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { IMessagingService } from '../../core/application/ports/messaging.interface';
export declare class RabbitMQService implements IMessagingService, OnModuleInit, OnModuleDestroy {
    private connection;
    private channel;
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private connect;
    publish(exchange: string, message: any): Promise<void>;
}
