// TypeScript interfaces and types for the bartender application

export interface Cocktail {
  cocktailId: number;
  cocktailName: string;
  cocktailDescription: string;
  cocktailPrice: number;
  cocktailIngredients: string;
  isAvailable: number;
}

export interface CocktailOrder {
  orderId: number;
  cocktailId: number;
  customerName: string;
  orderQuantity: number;
  orderStatus: OrderStatus;
  orderTimestamp: string;
  specialInstructions: string;
}

export interface OrderWithCocktailDetails extends CocktailOrder {
  cocktailName: string;
  cocktailPrice: number;
  cocktailDescription: string;
}

export interface CreateOrderRequest {
  cocktailId: number;
  customerName: string;
  orderQuantity: number;
  specialInstructions?: string;
}

export interface UpdateOrderStatusRequest {
  orderId: number;
  orderStatus: OrderStatus;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
}

export interface CreateOrderResponse {
  orderId: number;
}

export interface DatabaseResult {
  success: boolean;
  orderId?: number;
  error?: string;
}
