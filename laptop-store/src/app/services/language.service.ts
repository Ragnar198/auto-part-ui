import { Injectable } from '@angular/core';
import { TranslationService } from './translation.service';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor(private translationService: TranslationService) {}

  setLanguage(languageCode: string): void {
    this.translationService.setLanguage(languageCode);
  }

  changeLanguage(languageCode: string): void {
    this.translationService.setLanguage(languageCode);
  }

  getCurrentLanguage(): string {
    return this.translationService.getCurrentLanguage();
  }

  getAvailableLanguages() {
    return this.translationService.getAvailableLanguages();
  }
}
