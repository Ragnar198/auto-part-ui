import { Injectable, Inject, LOCALE_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<string>('en');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  constructor(@Inject(LOCALE_ID) private locale: string) {
    // Initialize with current locale or stored preference
    const storedLanguage = localStorage.getItem('selectedLanguage');
    const initialLanguage = storedLanguage || this.locale || 'en';
    this.currentLanguageSubject.next(initialLanguage);
  }

  getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }

  setLanguage(language: string): void {
    localStorage.setItem('selectedLanguage', language);
    this.currentLanguageSubject.next(language);
    
    // Reload the page with the new language path
    const currentPath = window.location.pathname;
    const pathWithoutLanguage = currentPath.replace(/^\/(en|hi|es)/, '');
    
    // For development, we'll just reload with a query parameter
    // In production, you'd redirect to the proper locale URL
    if (language === 'en') {
      window.location.href = pathWithoutLanguage || '/';
    } else {
      // For development, we'll use query parameters
      // In production with proper i18n builds, this would be: `/${language}${pathWithoutLanguage}`
      const separator = pathWithoutLanguage.includes('?') ? '&' : '?';
      window.location.href = `${pathWithoutLanguage}${separator}lang=${language}`;
    }
  }

  getAvailableLanguages() {
    return [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
      { code: 'es', name: 'Spanish', nativeName: 'Español' }
    ];
  }
}
