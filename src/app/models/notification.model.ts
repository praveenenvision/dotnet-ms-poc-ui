export interface NotificationLog {
  id: number;
  eventType: string;
  routingKey: string;
  message: string;
  traceId?: string;
  eventPayload?: string;
  createdAt: string;
}
