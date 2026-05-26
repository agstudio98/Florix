import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule, RouterLink],
  template: `
    <footer class="bg-gray-50 dark:bg-[#050505] border-t border-yellow-100 dark:border-yellow-900/30 pt-24 pb-12 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <!-- Logo & About -->
          <div class="col-span-1 md:col-span-2 space-y-6">
            <h2 class="font-oleo text-4xl text-yellow-600 dark:text-yellow-400">Florix</h2>
            <p class="text-gray-600 dark:text-gray-400 font-redhat text-lg max-w-md leading-relaxed">
              {{ 'FOOTER.ABOUT' | translate }}
            </p>
          </div>

          <!-- Quick Links -->
          <div class="space-y-6">
            <h3 class="font-viga text-xl text-gray-900 dark:text-white uppercase tracking-wider">
              {{ 'FOOTER.QUICK_LINKS' | translate }}
            </h3>
            <ul class="space-y-4 font-redhat text-gray-600 dark:text-gray-400 text-lg">
              <li><a routerLink="/" class="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">{{ 'NAV.HOME' | translate }}</a></li>
              <li><a routerLink="/catalog" class="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">{{ 'NAV.CATALOG' | translate }}</a></li>
              <li><a routerLink="/support" class="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">{{ 'NAV.SUPPORT' | translate }}</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="space-y-6">
            <h3 class="font-viga text-xl text-gray-900 dark:text-white uppercase tracking-wider">
              {{ 'FOOTER.CONTACT' | translate }}
            </h3>
            <ul class="space-y-4 font-redhat text-gray-600 dark:text-gray-400 text-lg">
              <li class="flex items-start space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-600 mt-1"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>{{ 'FOOTER.ADDRESS' | translate }}</span>
              </li>
              <li class="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-600"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.7 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>{{ 'FOOTER.PHONE' | translate }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom -->
        <div class="pt-12 border-t border-gray-200 dark:border-yellow-900/20 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p class="text-gray-500 dark:text-gray-500 font-redhat text-sm">
            © 2026 Florix. {{ 'FOOTER.RIGHTS' | translate }}
          </p>
          <p class="text-sm text-gray-500 dark:text-gray-500 font-redhat font-bold tracking-wide">
            {{ 'FOOTER.DESIGNED_BY' | translate }}
          </p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
