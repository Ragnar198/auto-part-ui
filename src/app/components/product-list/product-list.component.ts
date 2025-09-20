import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Product, ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedFilter: 'all' | 'B2B' | 'B2C' = 'all';
  
  // Jewelry filter properties
  selectedDesignStyle: string | null = null;
  selectedMetal: string = '';
  selectedCategory: string = '';
  
  // Available filter options
  availableDesignStyles: string[] = ['Latest Design', 'Vintage', 'Modern', 'Classic'];
  availableMetals: string[] = [];
  availableCategories: string[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.initializeFilterOptions();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.initializeFilterOptions();
      this.applyFilter();
    });
  }

  initializeFilterOptions(): void {
    // Initialize available metals from products
    this.availableMetals = [...new Set(this.products.map(p => p.metal).filter(metal => !!metal))] as string[];

    // Initialize categories from products
    this.availableCategories = [...new Set(this.products.map(p => p.category))].sort();
  }

  applyFilter(): void {
    let filtered = this.products;

    // Filter by customer type (B2B/B2C)
    if (this.selectedFilter !== 'all') {
      filtered = filtered.filter(p => p.type === this.selectedFilter);
    }

    // Filter by category
    if (this.selectedCategory) {
      filtered = filtered.filter(p => p.category === this.selectedCategory);
    }

    // Filter by metal type
    if (this.selectedMetal) {
      filtered = filtered.filter(p => p.metal === this.selectedMetal);
    }

    // Filter by design style
    if (this.selectedDesignStyle) {
      if (this.selectedDesignStyle === 'latest') {
        // For latest design, we can filter by more recent product categories or brands
        filtered = filtered.filter(p => 
          p.category.includes('Modern') || 
          p.category.includes('Designer') || 
          p.description.toLowerCase().includes('latest') ||
          p.description.toLowerCase().includes('modern') ||
          p.description.toLowerCase().includes('contemporary')
        );
      } else {
        const designStyle = this.selectedDesignStyle.toLowerCase();
        filtered = filtered.filter(p => 
          p.category.toLowerCase().includes(designStyle) ||
          p.description.toLowerCase().includes(designStyle)
        );
      }
    }

    this.filteredProducts = filtered;
  }

  clearJewelryFilters(): void {
    this.selectedDesignStyle = null;
    this.selectedMetal = '';
    this.applyFilter();
  }

  clearAllFilters(): void {
    this.selectedFilter = 'all';
    this.selectedCategory = '';
    this.clearJewelryFilters();
  }

  onFilterChange(filter: 'all' | 'B2B' | 'B2C'): void {
    this.selectedFilter = filter;
    this.applyFilter();
  }

  onCategoryChange(): void {
    this.applyFilter();
  }

  orderProduct(product: Product): void {
    this.router.navigate(['/order', product.id]);
  }

  addToCart(product: Product, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    
    this.cartService.addToCart(product, product.minQuantity);
    this.snackBar.open(
      `${product.name} added to cart!`,
      'View Cart',
      { 
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      }
    ).onAction().subscribe(() => {
      this.router.navigate(['/cart']);
    });
  }
}
