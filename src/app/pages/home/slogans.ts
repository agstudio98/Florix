import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-slogans',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-screen flex items-center py-24">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center w-full">
        <div class="glass p-12 rounded-[3rem] space-y-4 hover:-translate-y-2 transition-transform">
          <div class="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" class="text-yellow-600 dark:text-yellow-400"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 4c.2 2 .5 2 2 7-4 1.4-4.7 2.1-10 9Z"/><path d="M9 15.5 4.5 15C4.4 5 5 4.5 11 4"/><path d="M12 12c-2 4-2 7-1 8"/></svg>
          </div>
          <h3 class="font-viga text-2xl">{{ 'HOME.SLOGANS.ORGANIC' | translate }}</h3>
        </div>

        <div class="glass p-12 rounded-[3rem] space-y-4 hover:-translate-y-2 transition-transform">
          <div class="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" class="text-yellow-600 dark:text-yellow-400"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 class="font-viga text-2xl">{{ 'HOME.SLOGANS.LOCAL' | translate }}</h3>
        </div>

        <div class="glass p-12 rounded-[3rem] space-y-4 hover:-translate-y-2 transition-transform">
          <div class="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" class="text-yellow-600 dark:text-yellow-400"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h3 class="font-viga text-2xl">{{ 'HOME.SLOGANS.EXPERT' | translate }}</h3>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .glass {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(234, 179, 8, 0.1);
    }
    :host-context(.dark) .glass {
      background: rgba(0, 0, 0, 0.2);
    }
  `]
})
export class SlogansComponent {}
