import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../services/theme.service';
import { LanguageService } from '../services/language.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslateModule, CommonModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 w-full bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-yellow-100 dark:border-yellow-900 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <a routerLink="/" class="text-3xl font-bold font-oleo text-yellow-600 dark:text-yellow-400">
              Florix
            </a>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            <a routerLink="/catalog" routerLinkActive="text-yellow-600 dark:text-yellow-400" class="text-gray-700 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium font-viga transition-colors">
              {{ 'NAV.CATALOG' | translate }}
            </a>
            
            <div class="flex items-center space-x-4">
              <!-- Language Toggle -->
              <button (click)="lang.toggleLanguage()" class="flex items-center space-x-2 p-2 rounded-full hover:bg-yellow-50 dark:hover:bg-yellow-900 transition-all transform active:scale-95 text-gray-700 dark:text-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>
                </svg>
                <span class="text-sm font-viga uppercase tracking-wider">{{ lang.currentLang() }}</span>
              </button>

              <!-- Theme Toggle -->
              <button (click)="theme.toggleTheme()" class="p-2 rounded-full hover:bg-yellow-50 dark:hover:bg-yellow-900 transition-all transform active:scale-95">
                <svg *ngIf="!theme.darkMode()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-600"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                <svg *ngIf="theme.darkMode()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-400"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              </button>

              <!-- User Icon -->
              <a routerLink="/user" class="p-2 rounded-full text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-yellow-900">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </a>
            </div>
          </div>

          <!-- Mobile Navigation (Icons Only) -->
          <div class="md:hidden flex items-center space-x-2">
            <a routerLink="/catalog" class="p-2 text-gray-700 dark:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.3-4.3"/><path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16z"/><path d="M11 8h-4"/><path d="M9 6v4"/></svg>
            </a>
            <button (click)="lang.toggleLanguage()" class="flex items-center space-x-1 p-2 text-gray-700 dark:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>
              </svg>
              <span class="text-xs font-viga uppercase tracking-wider">{{ lang.currentLang() }}</span>
            </button>
            <button (click)="theme.toggleTheme()" class="p-2">
              <svg *ngIf="!theme.darkMode()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-600"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
              <svg *ngIf="theme.darkMode()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-400"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            </button>
            <a routerLink="/user" class="p-2 text-gray-700 dark:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </a>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public theme: ThemeService, public lang: LanguageService) {}
}
