import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products$: Observable<Product[]>;
  categories: string[] = [];
  brands: string[] = [];
  selectedCategory: string = '';
  selectedBrand: string = '';
  searchQuery: string = '';
  sortBy: string = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {
    this.products$ = this.productService.getAllProducts();
  }

  ngOnInit(): void {
    this.categories = this.productService.getCategories();
    this.brands = this.productService.getBrands();
    this.loadProducts();
  }

  loadProducts(): void {
    if (this.searchQuery) {
      this.products$ = this.productService.searchProducts(this.searchQuery);
    } else if (this.selectedCategory) {
      this.products$ = this.productService.getProductsByCategory(this.selectedCategory);
    } else if (this.selectedBrand) {
      this.products$ = this.productService.getProductsByBrand(this.selectedBrand);
    } else {
      this.products$ = this.productService.getAllProducts();
    }
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.selectedBrand = '';
    this.searchQuery = '';
    this.loadProducts();
  }

  onBrandChange(brand: string): void {
    this.selectedBrand = brand;
    this.selectedCategory = '';
    this.searchQuery = '';
    this.loadProducts();
  }

  onSearch(): void {
    this.selectedCategory = '';
    this.selectedBrand = '';
    this.loadProducts();
  }

  clearFilters(): void {
    this.selectedCategory = '';
    this.selectedBrand = '';
    this.searchQuery = '';
    this.loadProducts();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.snackBar.open(`${product.name} added to cart!`, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  }

  calculateDiscount(originalPrice: number, currentPrice: number): number {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  }
}
