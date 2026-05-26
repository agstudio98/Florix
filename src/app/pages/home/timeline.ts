import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-screen flex flex-col justify-center py-24 space-y-16">
      <h2 class="font-viga text-5xl text-center">{{ 'HOME.TIMELINE.TITLE' | translate }}</h2>
      
      <div class="relative w-full max-w-4xl mx-auto px-4">
        <!-- Line -->
        <div class="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-yellow-200 dark:bg-yellow-800 rounded-full"></div>
        
        <div class="space-y-24 relative">
          <!-- Item 1 -->
          <div class="flex items-center justify-between w-full">
            <div class="w-[45%] text-right pr-8">
              <h3 class="font-viga text-2xl text-yellow-600 dark:text-yellow-400">2020</h3>
              <p class="font-redhat text-lg text-gray-600 dark:text-gray-400">{{ 'HOME.TIMELINE.START' | translate }}</p>
            </div>
            <div class="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-yellow-600 dark:bg-yellow-400 border-4 border-white dark:border-black shadow-lg"></div>
            <div class="w-[45%]"></div>
          </div>

          <!-- Item 2 -->
          <div class="flex items-center justify-between w-full">
            <div class="w-[45%]"></div>
            <div class="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-yellow-600 dark:bg-yellow-400 border-4 border-white dark:border-black shadow-lg"></div>
            <div class="w-[45%] pl-8">
              <h3 class="font-viga text-2xl text-yellow-600 dark:text-yellow-400">2023</h3>
              <p class="font-redhat text-lg text-gray-600 dark:text-gray-400">{{ 'HOME.TIMELINE.EXPANSION' | translate }}</p>
            </div>
          </div>

          <!-- Item 3 -->
          <div class="flex items-center justify-between w-full">
            <div class="w-[45%] text-right pr-8">
              <h3 class="font-viga text-2xl text-yellow-600 dark:text-yellow-400">2026</h3>
              <p class="font-redhat text-lg text-gray-600 dark:text-gray-400">{{ 'HOME.TIMELINE.NOW' | translate }}</p>
            </div>
            <div class="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-yellow-600 dark:bg-yellow-400 border-4 border-white dark:border-black shadow-lg"></div>
            <div class="w-[45%]"></div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TimelineComponent {}
