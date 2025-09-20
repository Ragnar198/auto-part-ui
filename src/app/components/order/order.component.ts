import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService, Product } from '../../services/product.service';
import { OrderService, Order, OrderItem } from '../../services/order.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss']
})
export class OrderComponent implements OnInit {
  product: Product | null = null;
  orderForm: FormGroup;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private productService: ProductService,
    private orderService: OrderService,
    private snackBar: MatSnackBar
  ) {
    this.orderForm = this.fb.group({
      customerName: ['', Validators.required],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerPhone: ['', Validators.required],
      customerType: ['B2C', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      shippingAddress: ['', Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.loadProduct(productId);
    }
  }

  loadProduct(id: string): void {
    this.productService.getProductById(id).subscribe(product => {
      if (product) {
        this.product = product;
        this.orderForm.patchValue({
          customerType: product.type,
          quantity: product.minQuantity
        });
        this.updateQuantityValidation();
      } else {
        this.snackBar.open('Product not found', 'Close', { duration: 3000 });
        this.router.navigate(['/products']);
      }
    });
  }

  updateQuantityValidation(): void {
    if (this.product) {
      const quantityControl = this.orderForm.get('quantity');
      quantityControl?.setValidators([
        Validators.required,
        Validators.min(this.product.minQuantity),
        Validators.max(this.product.stock)
      ]);
      quantityControl?.updateValueAndValidity();
    }
  }

  onCustomerTypeChange(): void {
    this.updateQuantityValidation();
  }

  calculateTotal(): number {
    if (!this.product) return 0;
    const quantity = this.orderForm.get('quantity')?.value || 0;
    return this.product.price * quantity;
  }

  onSubmit(): void {
    if (this.orderForm.valid && this.product) {
      this.loading = true;
      
      const formValue = this.orderForm.value;
      const orderItem: OrderItem = {
        product: this.product,
        quantity: formValue.quantity,
        totalPrice: this.calculateTotal()
      };

      const order: Omit<Order, 'id' | 'orderDate'> = {
        customerName: formValue.customerName,
        customerEmail: formValue.customerEmail,
        customerPhone: formValue.customerPhone,
        customerType: formValue.customerType,
        items: [orderItem],
        totalAmount: this.calculateTotal(),
        status: 'pending',
        shippingAddress: formValue.shippingAddress,
        notes: formValue.notes
      };

      this.orderService.createOrder(order).subscribe(createdOrder => {
        this.loading = false;
        this.snackBar.open(`Order ${createdOrder.id} created successfully!`, 'Close', { 
          duration: 5000,
          panelClass: ['success-snackbar']
        });
        this.router.navigate(['/products']);
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
