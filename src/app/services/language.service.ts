import { Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  currentLang = signal<string>(
    typeof window !== 'undefined' ? localStorage.getItem('lang') || 'es' : 'es'
  );

  constructor(private translate: TranslateService) {
    this.translate.setFallbackLang('es');
    this.translate.use(this.currentLang());
  }

  toggleLanguage() {
    const newLang = this.currentLang() === 'es' ? 'en' : 'es';
    this.currentLang.set(newLang);
    this.translate.use(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('lang', newLang);
    }
  }
}
