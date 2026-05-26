import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-who-we-are',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-screen flex items-center py-24">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-24 items-center w-full">
        <div class="relative">
          <div class="absolute -top-10 -left-10 w-40 h-40 bg-yellow-100 dark:bg-yellow-900/30 rounded-full blur-3xl"></div>
          <img 
            src="https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&q=80&w=800" 
            class="rounded-[4rem] shadow-2xl relative z-10"
            alt="Florix Store"
          >
        </div>
        <div class="space-y-10">
          <h2 class="font-viga text-5xl text-gray-900 dark:text-white">
            {{ 'HOME.WHO.TITLE' | translate }}
          </h2>
          <p class="font-redhat text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            {{ 'HOME.WHO.DESC' | translate }}
          </p>
          <div class="flex items-center space-x-4 text-yellow-600 dark:text-yellow-400 font-bold">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
             <span>Calidad Garantizada</span>
          </div>
        </div>
      </div>
    </section>
  `
})
export class WhoWeAreComponent {}
