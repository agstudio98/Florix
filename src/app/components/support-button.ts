import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-support-button',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a routerLink="/support" class="fixed bottom-6 right-6 z-50 p-4 bg-yellow-600 dark:bg-yellow-400 text-white dark:text-black rounded-full shadow-2xl hover:scale-110 transition-all active:scale-95 group">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
      <span class="absolute right-full mr-4 bg-black dark:bg-white text-white dark:text-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Soporte
      </span>
    </a>
  `
})
export class SupportButtonComponent {}
