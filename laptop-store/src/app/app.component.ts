import { Component, OnInit } from '@angular/core';
import { CartService } from './services/cart.service';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Laptops and Computers';
  
  availableLanguages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'fr', name: 'French', nativeName: 'Français' }
  ];

  currentLanguage = 'en';

  constructor(
    public cart: CartService,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.currentLanguage = this.languageService.getCurrentLanguage();
  }

  switchLanguage(langCode: string): void {
    this.currentLanguage = langCode;
    this.languageService.setLanguage(langCode);
  }

  getCurrentLanguageName(): string {
    const lang = this.availableLanguages.find(l => l.code === this.currentLanguage);
    return lang ? lang.nativeName : 'English';
  }
}
