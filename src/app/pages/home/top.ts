import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-products',
  standalone: true,
  imports: [TranslateModule, CommonModule],
  template: `
    <section class="min-h-screen flex flex-col justify-center py-24 space-y-20">
      <div class="flex justify-between items-end">
        <h2 class="font-viga text-5xl text-gray-900 dark:text-white">{{ 'HOME.TOP.TITLE' | translate }}</h2>
        <a href="#" class="text-yellow-600 dark:text-yellow-400 font-bold hover:underline">{{ 'HOME.TOP.VIEW_ALL' | translate }} →</a>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div *ngFor="let p of products" class="group bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-yellow-100 dark:border-yellow-900 hover:shadow-2xl transition-all duration-500">
          <div class="h-80 overflow-hidden">
            <img [src]="p.img" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" [alt]="p.name">
          </div>
          <div class="p-8 space-y-4">
            <h3 class="font-viga text-2xl text-gray-900 dark:text-white">{{p.name}}</h3>
            <div class="flex justify-between items-center">
              <span class="text-yellow-600 dark:text-yellow-400 font-bold text-xl">{{p.price | currency}}</span>
              <button class="p-4 rounded-2xl bg-yellow-50 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-600 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-black transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TopProductsComponent {
  products = [
    { name: 'Monstera Deliciosa', price: 4500, img: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600' },
    { name: 'Ficus Lyrata', price: 8200, img: 'https://images.unsplash.com/photo-1544860707-c352cc5a92e3?auto=format&fit=crop&q=80&w=600' },
    { name: 'Sansevieria', price: 2100, img: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=600' }
  ];
}
