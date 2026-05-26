import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  darkMode = signal<boolean>(
    typeof window !== 'undefined' ? localStorage.getItem('theme') === 'dark' : false
  );

  constructor() {
    effect(() => {
      if (typeof window !== 'undefined') {
        const root = window.document.documentElement;
        if (this.darkMode()) {
          root.classList.add('dark');
          localStorage.setItem('theme', 'dark');
        } else {
          root.classList.remove('dark');
          localStorage.setItem('theme', 'light');
        }
      }
    });
  }

  toggleTheme() {
    this.darkMode.update(v => !v);
  }
}
