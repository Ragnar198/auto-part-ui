import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
  totalPrice: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<Cart>(this.getCartState());

  constructor() {
    // Load cart from localStorage if available
    this.loadCartFromStorage();
  }

  getCart(): Observable<Cart> {
    return this.cartSubject.asObservable();
  }

  addToCart(product: Product, quantity: number = 1): void {
    const existingItemIndex = this.cartItems.findIndex(item => item.product.id === product.id);
    
    if (existingItemIndex >= 0) {
      // Update existing item
      this.cartItems[existingItemIndex].quantity += quantity;
      this.cartItems[existingItemIndex].totalPrice = 
        this.cartItems[existingItemIndex].quantity * product.price;
    } else {
      // Add new item
      const newItem: CartItem = {
        product: product,
        quantity: quantity,
        totalPrice: quantity * product.price
      };
      this.cartItems.push(newItem);
    }
    
    this.updateCart();
  }

  removeFromCart(productId: string): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.updateCart();
  }

  updateQuantity(productId: string, quantity: number): void {
    const itemIndex = this.cartItems.findIndex(item => item.product.id === productId);
    if (itemIndex >= 0) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        this.cartItems[itemIndex].quantity = quantity;
        this.cartItems[itemIndex].totalPrice = quantity * this.cartItems[itemIndex].product.price;
        this.updateCart();
      }
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.updateCart();
  }

  getCartItemCount(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  getCartTotal(): number {
    return this.cartItems.reduce((total, item) => total + item.totalPrice, 0);
  }

  private getCartState(): Cart {
    return {
      items: this.cartItems,
      totalItems: this.getCartItemCount(),
      totalAmount: this.getCartTotal()
    };
  }

  private updateCart(): void {
    this.saveCartToStorage();
    this.cartSubject.next(this.getCartState());
  }

  private saveCartToStorage(): void {
    localStorage.setItem('hli_cart', JSON.stringify(this.cartItems));
  }

  private loadCartFromStorage(): void {
    const savedCart = localStorage.getItem('hli_cart');
    if (savedCart) {
      try {
        this.cartItems = JSON.parse(savedCart);
        this.cartSubject.next(this.getCartState());
      } catch (error) {
        console.error('Error loading cart from storage:', error);
        this.cartItems = [];
      }
    }
  }
}
