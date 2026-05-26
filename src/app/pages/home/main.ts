import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-main',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-yellow-50 to-white dark:from-black dark:to-yellow-950 transition-colors">
      <!-- Decorative Organic Shapes -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div class="relative z-10 text-center px-4 max-w-4xl">
        <h1 class="font-oleo text-8xl md:text-9xl text-yellow-600 dark:text-yellow-400 mb-6 drop-shadow-sm">
          {{ 'HOME.MAIN.TITLE' | translate }}
        </h1>
        <p class="font-viga text-2xl md:text-3xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {{ 'HOME.MAIN.SLOGAN' | translate }}
        </p>
        
        <div class="mt-12">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto text-yellow-600 dark:text-yellow-400 animate-bounce">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
          </svg>
        </div>
      </div>
    </section>
  `
})
export class HomeMainComponent {}
