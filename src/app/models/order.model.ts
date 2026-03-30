export interface Order {
  id: number;
  customerEmail: string;
  totalAmount: number;
  status: string;
  traceId?: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  customerEmail: string;
  items: CreateOrderItemRequest[];
}

export interface CreateOrderItemRequest {
  productId: number;
  quantity: number;
}

export interface ModifyOrderRequest {
  items: CreateOrderItemRequest[];
}

export interface CancelOrderRequest {
  reason: string;
}
