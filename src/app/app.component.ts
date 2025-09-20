import { Component, OnInit, LOCALE_ID, Inject } from '@angular/core';
import { CartService, Cart } from './services/cart.service';
import { TranslationService } from './services/translation.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Laptops and Computers';
  cart: Cart = { items: [], totalItems: 0, totalAmount: 0 };
  currentLanguage = 'en';
  availableLanguages: any[] = [];

  constructor(
    private cartService: CartService,
    private translationService: TranslationService,
    @Inject(LOCALE_ID) public locale: string
  ) {
    this.availableLanguages = this.translationService.getAvailableLanguages();
  }

  ngOnInit(): void {
    this.cartService.getCart().subscribe(cart => {
      this.cart = cart;
    });

    this.translationService.currentLanguage$.subscribe(language => {
      this.currentLanguage = language;
    });
  }

  switchLanguage(language: string): void {
    this.translationService.setLanguage(language);
  }

  getCurrentLanguageName(): string {
    const lang = this.availableLanguages.find(l => l.code === this.currentLanguage);
    return lang ? lang.nativeName : 'English';
  }
}
