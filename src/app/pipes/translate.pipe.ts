import { Pipe, PipeTransform, OnDestroy } from '@angular/core';
import { TranslationService } from '../services/translation.service';
import { Subscription } from 'rxjs';

@Pipe({
  name: 'translate',
  pure: false
})
export class TranslatePipe implements PipeTransform, OnDestroy {
  private subscription?: Subscription;
  private lastKey?: string;
  private lastParams?: any;
  private lastLang?: string;
  private lastValue?: string;

  constructor(private translationService: TranslationService) {}

  transform(key: string, params?: any): string {
    const currentLang = this.translationService.getCurrentLanguage();
    
    // Check if we can use cached value
    if (this.lastKey === key && 
        JSON.stringify(this.lastParams) === JSON.stringify(params) && 
        this.lastLang === currentLang && 
        this.lastValue) {
      return this.lastValue;
    }

    // Cache the current values
    this.lastKey = key;
    this.lastParams = params;
    this.lastLang = currentLang;
    this.lastValue = this.translationService.translate(key, params);

    return this.lastValue;
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
