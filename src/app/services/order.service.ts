import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

export interface OrderItem {
  product: Product;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerType: 'B2B' | 'B2C';
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered';
  orderDate: Date;
  shippingAddress: string;
  notes?: string;
  shippingCost?: number;
  giftWrap?: boolean;
  urgentDelivery?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders: Order[] = [
    {
      id: 'ORD001',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah@email.com',
      customerPhone: '+1-555-0123',
      customerType: 'B2C',
      items: [
        {
          product: {
            id: '1',
            name: 'Handmade Crochet Baby Blanket',
            description: 'Soft and warm baby blanket made with premium cotton yarn',
            price: 45.99,
            category: 'Baby Items',
            imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop',
            vendor: 'Artisan Mary',
            stock: 15,
            type: 'B2C',
            minQuantity: 1
          },
          quantity: 2,
          totalPrice: 91.98
        }
      ],
      totalAmount: 91.98,
      status: 'confirmed',
      orderDate: new Date('2024-01-15'),
      shippingAddress: '123 Main St, Anytown, ST 12345'
    },
    {
      id: 'ORD002',
      customerName: 'Restaurant Supply Co.',
      customerEmail: 'orders@restaurantsupply.com',
      customerPhone: '+1-555-0456',
      customerType: 'B2B',
      items: [
        {
          product: {
            id: '7',
            name: 'Crochet Table Runner Collection',
            description: 'Set of 12 elegant table runners for restaurants',
            price: 240.00,
            category: 'Home Decor',
            imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
            vendor: 'Hospitality Textiles',
            stock: 3,
            type: 'B2B',
            minQuantity: 12
          },
          quantity: 24,
          totalPrice: 480.00
        }
      ],
      totalAmount: 480.00,
      status: 'processing',
      orderDate: new Date('2024-01-20'),
      shippingAddress: '456 Business Ave, Commerce City, ST 67890'
    }
  ];

  private ordersSubject = new BehaviorSubject<Order[]>(this.orders);
  public orders$ = this.ordersSubject.asObservable();

  constructor() { }

  getOrders(): Observable<Order[]> {
    return this.orders$;
  }

  getOrderById(id: string): Observable<Order | undefined> {
    return of(this.orders.find(order => order.id === id));
  }

  createOrder(order: Omit<Order, 'id' | 'orderDate'>): Observable<Order> {
    const newOrder: Order = {
      ...order,
      id: 'ORD' + (this.orders.length + 1).toString().padStart(3, '0'),
      orderDate: new Date()
    };
    
    this.orders.push(newOrder);
    this.ordersSubject.next(this.orders);
    return of(newOrder);
  }

  updateOrderStatus(orderId: string, status: Order['status']): Observable<Order | null> {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      this.ordersSubject.next(this.orders);
      return of(order);
    }
    return of(null);
  }

  getOrdersByVendor(vendor: string): Observable<Order[]> {
    const vendorOrders = this.orders.filter(order => 
      order.items.some(item => item.product.vendor === vendor)
    );
    return of(vendorOrders);
  }
}
