import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from '../../services/order.service';
import { ProductService } from '../../services/product.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-vendor-dashboard',
  templateUrl: './vendor-dashboard.component.html',
  styleUrls: ['./vendor-dashboard.component.scss']
})
export class VendorDashboardComponent implements OnInit {
  orders: Order[] = [];
  vendors: string[] = [];
  selectedVendor = '';
  displayedColumns: string[] = ['orderId', 'customer', 'product', 'quantity', 'total', 'status', 'date', 'actions'];

  constructor(
    private orderService: OrderService,
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadVendors();
    this.loadOrders();
  }

  loadVendors(): void {
    this.productService.getProducts().subscribe(products => {
      this.vendors = [...new Set(products.map(p => p.vendor))];
      if (this.vendors.length > 0) {
        this.selectedVendor = this.vendors[0];
        this.filterOrdersByVendor();
      }
    });
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe(orders => {
      this.orders = orders;
      this.filterOrdersByVendor();
    });
  }

  filterOrdersByVendor(): void {
    if (this.selectedVendor) {
      this.orderService.getOrdersByVendor(this.selectedVendor).subscribe(orders => {
        this.orders = orders;
      });
    }
  }

  onVendorChange(): void {
    this.filterOrdersByVendor();
  }

  updateOrderStatus(orderId: string, status: Order['status']): void {
    this.orderService.updateOrderStatus(orderId, status).subscribe(updatedOrder => {
      if (updatedOrder) {
        this.snackBar.open(`Order ${orderId} status updated to ${status}`, 'Close', { 
          duration: 3000 
        });
        this.loadOrders();
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'warn';
      case 'confirmed': return 'accent';
      case 'processing': return 'primary';
      case 'shipped': return 'primary';
      case 'delivered': return 'primary';
      default: return '';
    }
  }

  getTotalRevenue(): number {
    return this.orders.reduce((total, order) => total + order.totalAmount, 0);
  }

  getOrderCount(): number {
    return this.orders.length;
  }

  getPendingOrders(): number {
    return this.orders.filter(order => order.status === 'pending').length;
  }
}
