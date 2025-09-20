import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService, Cart, CartItem } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: Cart = { items: [], totalItems: 0, totalAmount: 0 };
  loading = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.cartService.getCart().subscribe(cart => {
      this.cart = cart;
    });
  }

  updateQuantity(item: CartItem, quantity: number): void {
    if (quantity < item.product.minQuantity) {
      this.snackBar.open(
        `Minimum quantity for ${item.product.name} is ${item.product.minQuantity}`,
        'Close',
        { duration: 3000 }
      );
      return;
    }
    
    if (quantity > item.product.stock) {
      this.snackBar.open(
        `Only ${item.product.stock} items available for ${item.product.name}`,
        'Close',
        { duration: 3000 }
      );
      return;
    }

    this.cartService.updateQuantity(item.product.id, quantity);
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
    this.snackBar.open(`${item.product.name} removed from cart`, 'Close', {
      duration: 2000
    });
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.snackBar.open('Cart cleared', 'Close', { duration: 2000 });
  }

  proceedToCheckout(): void {
    if (this.cart.items.length === 0) {
      this.snackBar.open('Your cart is empty', 'Close', { duration: 2000 });
      return;
    }
    
    this.router.navigate(['/checkout']);
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }

  getItemSubtotal(item: CartItem): number {
    return item.quantity * item.product.price;
  }
}
