export interface IMessagingService {
  publish(event: string, data: any): Promise<void>;
}