import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalAmount = 0;
  currentStep = 1;
  
  // Customer Information
  customerInfo = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  };

  // Payment Information
  paymentInfo = {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: ''
  };

  isProcessing = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe(cart => {
      this.cartItems = cart.items;
      this.totalAmount = cart.totalAmount;
      
      if (cart.items.length === 0) {
        this.router.navigate(['/']);
      }
    });
  }

  nextStep(): void {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  isStepValid(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.isCustomerInfoValid();
      case 2:
        return this.isPaymentInfoValid();
      case 3:
        return true;
      default:
        return false;
    }
  }

  isCustomerInfoValid(): boolean {
    return !!(this.customerInfo.firstName && 
             this.customerInfo.lastName && 
             this.customerInfo.email && 
             this.customerInfo.phone && 
             this.customerInfo.address && 
             this.customerInfo.city && 
             this.customerInfo.zipCode);
  }

  isPaymentInfoValid(): boolean {
    return !!(this.paymentInfo.cardNumber && 
             this.paymentInfo.expiryDate && 
             this.paymentInfo.cvv && 
             this.paymentInfo.cardHolderName);
  }

  placeOrder(): void {
    if (!this.isStepValid()) return;

    this.isProcessing = true;

    const orderData = {
      customerName: `${this.customerInfo.firstName} ${this.customerInfo.lastName}`,
      customerEmail: this.customerInfo.email,
      customerPhone: this.customerInfo.phone,
      customerType: 'B2C' as const,
      items: this.cartItems,
      totalAmount: this.totalAmount,
      status: 'pending' as const,
      shippingAddress: `${this.customerInfo.address}, ${this.customerInfo.city}, ${this.customerInfo.state} ${this.customerInfo.zipCode}`,
      paymentMethod: 'Credit Card',
      notes: `Payment processed with card ending in ${this.paymentInfo.cardNumber.slice(-4)}`
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (order) => {
        // Clear cart
        this.cartService.clearCart();
        
        // Navigate to order confirmation - use order.id instead of orderId
        this.router.navigate(['/order', order.id]);
      },
      error: (error) => {
        console.error('Order failed:', error);
        this.isProcessing = false;
      }
    });
  }

  formatCardNumber(event: any): void {
    let value = event.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    this.paymentInfo.cardNumber = formattedValue;
  }

  formatExpiryDate(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    this.paymentInfo.expiryDate = value;
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}
