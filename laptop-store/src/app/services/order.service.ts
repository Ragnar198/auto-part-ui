import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from './cart.service';

export interface Order {
  id: string;
  customerInfo: CustomerInfo;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderDate: Date;
  estimatedDelivery?: Date;
  trackingNumber?: string;
  vendorId: string;
  shippingAddress: ShippingAddress;
  paymentInfo: PaymentInfo;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentInfo {
  method: 'credit' | 'debit' | 'paypal' | 'bank_transfer';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  paypalEmail?: string;
  bankAccount?: string;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders = new BehaviorSubject<Order[]>([]);
  public orders$ = this.orders.asObservable();

  constructor() {
    this.loadOrdersFromStorage();
  }

  placeOrder(
    customerInfo: CustomerInfo,
    shippingAddress: ShippingAddress,
    paymentInfo: PaymentInfo,
    items: CartItem[]
  ): Observable<Order> {
    const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    const order: Order = {
      id: this.generateOrderId(),
      customerInfo,
      shippingAddress,
      paymentInfo,
      items,
      total,
      status: OrderStatus.PENDING,
      orderDate: new Date(),
      estimatedDelivery: this.calculateEstimatedDelivery(),
      trackingNumber: this.generateTrackingNumber(),
      vendorId: this.getVendorFromItems(items)
    };

    const currentOrders = this.orders.value;
    currentOrders.unshift(order);
    this.updateOrders(currentOrders);

    // Simulate order processing
    setTimeout(() => {
      this.updateOrderStatus(order.id, OrderStatus.CONFIRMED);
    }, 2000);

    return new BehaviorSubject(order).asObservable();
  }

  getOrderById(orderId: string): Observable<Order | undefined> {
    const order = this.orders.value.find(o => o.id === orderId);
    return new BehaviorSubject(order).asObservable();
  }

  getOrdersByCustomer(email: string): Observable<Order[]> {
    const customerOrders = this.orders.value.filter(o => o.customerInfo.email === email);
    return new BehaviorSubject(customerOrders).asObservable();
  }

  getOrdersByVendor(vendorId: string): Observable<Order[]> {
    const vendorOrders = this.orders.value.filter(o => o.vendorId === vendorId);
    return new BehaviorSubject(vendorOrders).asObservable();
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    const currentOrders = this.orders.value;
    const orderIndex = currentOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex >= 0) {
      currentOrders[orderIndex].status = status;
      this.updateOrders(currentOrders);
    }
  }

  cancelOrder(orderId: string): void {
    this.updateOrderStatus(orderId, OrderStatus.CANCELLED);
  }

  trackOrder(orderId: string): Observable<Order | undefined> {
    return this.getOrderById(orderId);
  }

  private generateOrderId(): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 5);
    return `ORD-${timestamp}-${random}`.toUpperCase();
  }

  private generateTrackingNumber(): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    let result = '';
    
    // Generate 2 letters
    for (let i = 0; i < 2; i++) {
      result += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    
    // Generate 8 numbers
    for (let i = 0; i < 8; i++) {
      result += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    
    return result;
  }

  private calculateEstimatedDelivery(): Date {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 7) + 3); // 3-10 days
    return deliveryDate;
  }

  private getVendorFromItems(items: CartItem[]): string {
    // For simplicity, use the vendor of the first item
    // In a real app, you might split orders by vendor
    return items.length > 0 ? items[0].product.vendorId : 'UNKNOWN_VENDOR';
  }

  private updateOrders(orders: Order[]): void {
    this.orders.next(orders);
    this.saveOrdersToStorage(orders);
  }

  private saveOrdersToStorage(orders: Order[]): void {
    localStorage.setItem('orders', JSON.stringify(orders, (key, value) => {
      if (value instanceof Date) {
        return value.toISOString();
      }
      return value;
    }));
  }

  private loadOrdersFromStorage(): void {
    const stored = localStorage.getItem('orders');
    if (stored) {
      try {
        const orders: Order[] = JSON.parse(stored, (key, value) => {
          if (key === 'orderDate' || key === 'estimatedDelivery') {
            return new Date(value);
          }
          return value;
        });
        this.orders.next(orders);
      } catch (error) {
        console.error('Error loading orders from storage:', error);
        this.orders.next([]);
      }
    }
  }
}
