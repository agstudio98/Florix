import { Component, signal, computed } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [TranslateModule, CommonModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-24 space-y-16">
      <div class="space-y-8 text-center">
        <h1 class="font-viga text-6xl md:text-7xl text-gray-900 dark:text-white tracking-tight">{{ 'CATALOG.TITLE' | translate }}</h1>
        <div class="relative max-w-2xl mx-auto group">
          <div class="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <input 
            type="text" 
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearchChange()"
            [placeholder]="'CATALOG.SEARCH' | translate"
            class="relative w-full pl-16 pr-6 py-6 rounded-full bg-white dark:bg-zinc-900 border-none focus:ring-4 focus:ring-yellow-600/20 text-xl font-redhat transition-all shadow-xl dark:shadow-none"
          >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" class="absolute left-6 top-1/2 -translate-y-1/2 text-yellow-600 dark:text-yellow-400 group-hover:scale-110 transition-transform">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
        </div>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap gap-4 justify-center">
        <button 
          *ngFor="let cat of categories" 
          (click)="changeCategory(cat.id)"
          [class.bg-yellow-600]="selectedCategory() === cat.id"
          [class.text-white]="selectedCategory() === cat.id"
          [class.shadow-xl]="selectedCategory() === cat.id"
          [class.shadow-yellow-600/40]="selectedCategory() === cat.id"
          class="px-10 py-4 rounded-2xl border-2 border-transparent bg-yellow-50/50 dark:bg-zinc-900 hover:border-yellow-600 font-viga text-lg transition-all transform hover:-translate-y-1"
        >
          {{ 'CATALOG.CATEGORIES.' + cat.id | translate }}
        </button>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div *ngFor="let p of paginatedProducts()" class="group bg-white dark:bg-zinc-900 rounded-[3rem] overflow-hidden border border-yellow-100/50 dark:border-yellow-900/30 hover:shadow-[0_35px_60px_-15px_rgba(234,179,8,0.15)] transition-all duration-500 flex flex-col h-full">
          <div class="h-72 overflow-hidden relative flex items-center justify-center bg-gradient-to-br from-yellow-50/30 to-white dark:from-yellow-950/5 dark:to-zinc-900 transition-colors">
            <div class="text-yellow-600/30 dark:text-yellow-400/10 group-hover:scale-110 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-all duration-700 transform">
                <svg *ngIf="p.icon === 'palm'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h11Z"/><path d="M13 10.5c0 1.93-1.57 3.5-3.5 3.5H2c0-2.21 3.36-4 7.5-4h3.5Z"/><path d="M13 8c0 2.21 3.36 4 7.5 4H22c0-1.93-1.57-3.5-3.5-3.5H13Z"/><path d="M13 8c0-2.76 2.46-5 5.5-5S22 5.24 22 8h-9Z"/><path d="M12 8v14"/></svg>
                <svg *ngIf="p.icon === 'shovel'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22v-5l5-5 5 5-5 5z"/><path d="M9.5 14.5 16 8"/><path d="m17 2 5 5-.5.5a3.53 3.53 0 0 1-5 0s0 0 0 0a3.53 3.53 0 0 1 0-5l.5-.5Z"/></svg>
                <svg *ngIf="p.icon === 'soil'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14v6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6"/></svg>
                <svg *ngIf="p.icon === 'seeds'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
                <svg *ngIf="p.icon === 'cactus'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21a2 2 0 0 1-2-2V8a3 3 0 0 1 6 0v11a2 2 0 0 1-2 2H7Z"/><path d="M17 21a2 2 0 0 0 2-2v-7a3 3 0 0 0-6 0v7a2 2 0 0 0 2 2h2Z"/><path d="M12 21v-4"/></svg>
                <svg *ngIf="p.icon === 'pruner'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.4 14.4 20 20"/><path d="m14.4 9.6 5.6-5.6"/><path d="M14.4 14.4a5 5 0 0 1-7.1 0l-5-5a5 5 0 1 1 7.1-7.1l5 5a5 5 0 0 1 0 7.1Z"/></svg>
                <svg *ngIf="p.icon === 'flower'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V8"/><path d="M12 8c2-2 4-2 6 0s2 4 0 6-4 2-6 0"/><path d="M12 8c-2-2-4-2-6 0s-2 4 0 6 4 2 6 0"/><path d="M12 14c2-2 4-2 6 0s2 4 0 6-4 2-6 0"/><path d="M12 14c-2-2-4-2-6 0s-2 4 0 6 4 2 6 0"/></svg>
                <svg *ngIf="p.icon === 'tree'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 3-7 1.5-3"/><path d="m12 19-3-7-1.5-3"/><path d="M17 13c3.5 0 5-2.5 5-5s-1.5-5-5-5-5 2.5-5 5 1.5 5 5 5z"/><path d="M7 13c3.5 0 5-2.5 5-5s-1.5-5-5-5-5 2.5-5 5 1.5 5 5 5z"/><path d="M12 19v3"/></svg>
                <svg *ngIf="p.icon === 'pot'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8 16 22H8L6 8h12Z"/><path d="M5 8h14"/></svg>
                <svg *ngIf="p.icon === 'water'" xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10l-7-4-7 4Z"/><path d="m12 6 7 4"/><path d="m12 6-7 4"/><path d="M2 10l5 4"/><path d="M22 10l-5 4"/></svg>
            </div>
            <div class="absolute top-6 right-6 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold font-viga text-yellow-600 dark:text-yellow-400 border border-yellow-100 dark:border-yellow-900/50">
               {{ 'CATALOG.CATEGORIES.' + p.categoryKey | translate }}
            </div>
          </div>
          <div class="p-8 flex flex-col flex-grow space-y-6">
            <h3 class="font-viga text-2xl text-gray-900 dark:text-white leading-tight min-h-[4rem] flex items-center">
                {{ 'CATALOG.PRODUCTS.' + p.id | translate }}
            </h3>
            <div class="flex flex-col space-y-6 mt-auto">
              <div class="flex justify-between items-center">
                <span class="text-3xl font-viga text-yellow-600 dark:text-yellow-400 tracking-tight">{{p.price | currency}}</span>
              </div>
              <button 
                (click)="orderProduct(p)"
                class="relative w-full py-4 rounded-2xl bg-yellow-600 dark:bg-yellow-400 text-white dark:text-black font-viga text-lg overflow-hidden group/btn hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-yellow-600/20"
              >
                <span class="relative z-10 flex items-center justify-center space-x-2">
                  <span>{{ 'CATALOG.BUY' | translate }}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="group-hover/btn:translate-x-1 transition-transform">
                    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                  </svg>
                </span>
                <div class="absolute inset-0 bg-yellow-700 dark:bg-yellow-300 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div class="flex flex-col items-center space-y-6 pt-12">
        <p class="text-gray-500 dark:text-gray-400 font-viga text-lg">
          {{ 'CATALOG.PAGINATION' | translate: { page: currentPage(), total: totalPages() } }}
        </p>
        <div class="flex justify-center space-x-3">
          <button (click)="prevPage()" [disabled]="currentPage() === 1" class="w-14 h-14 rounded-2xl flex items-center justify-center bg-white dark:bg-zinc-900 border-2 border-yellow-100 dark:border-yellow-900 disabled:opacity-30 hover:border-yellow-600 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div class="flex space-x-2">
            <button *ngFor="let page of pageArray()" (click)="currentPage.set(page)" class="w-14 h-14 rounded-2xl flex items-center justify-center font-viga text-xl transition-all" [class.bg-yellow-600]="currentPage() === page" [class.text-white]="currentPage() === page" [class.bg-white]="currentPage() !== page" [class.dark:bg-zinc-900]="currentPage() !== page" [class.border-2]="currentPage() !== page" [class.border-yellow-50]="currentPage() !== page">
              {{page}}
            </button>
          </div>
          <button (click)="nextPage()" [disabled]="currentPage() === totalPages()" class="w-14 h-14 rounded-2xl flex items-center justify-center bg-white dark:bg-zinc-900 border-2 border-yellow-100 dark:border-yellow-900 disabled:opacity-30 hover:border-yellow-600 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Mockup -->
    <div *ngIf="showModal()" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
       <div class="bg-white dark:bg-zinc-900 p-12 rounded-[4rem] max-w-md w-full text-center space-y-8 shadow-2xl border border-yellow-100 dark:border-yellow-900/30 transform animate-in fade-in zoom-in duration-300">
          <div class="relative w-24 h-24 mx-auto mb-4">
             <div class="absolute inset-0 bg-yellow-100 dark:bg-yellow-900/30 rounded-full animate-ping opacity-25"></div>
             <div class="relative w-24 h-24 bg-yellow-500 dark:bg-yellow-400 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/40">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
             </div>
          </div>
          <h2 class="font-viga text-4xl text-gray-900 dark:text-white">{{ 'CATALOG.MODAL.THANKS' | translate }}</h2>
          <p class="font-redhat text-xl text-gray-600 dark:text-gray-400 leading-relaxed" [innerHTML]="'CATALOG.MODAL.MESSAGE' | translate: { product: getTranslatedProductName(selectedProduct()?.id) }">
          </p>
          <button (click)="showModal.set(false)" class="w-full py-5 rounded-3xl bg-gray-900 dark:bg-white text-white dark:text-black font-viga text-xl hover:scale-[1.02] transition-all">
            {{ 'CATALOG.MODAL.CLOSE' | translate }}
          </button>
       </div>
    </div>
  `
})
export class CatalogPageComponent {
  searchQuery = '';
  currentPage = signal(1);
  pageSize = 8;
  selectedCategory = signal('ALL');
  showModal = signal(false);
  selectedProduct = signal<any>(null);

  categories = [
    { id: 'ALL' },
    { id: 'INTERIOR' },
    { id: 'TOOLS' },
    { id: 'SUBSTRATES' },
    { id: 'SEEDS' }
  ];

  products = [
    { id: 'KENTIA', price: 15000, categoryKey: 'INTERIOR', icon: 'palm' },
    { id: 'SHOVEL', price: 2500, categoryKey: 'TOOLS', icon: 'shovel' },
    { id: 'SOIL', price: 1200, categoryKey: 'SUBSTRATES', icon: 'soil' },
    { id: 'SUNFLOWER', price: 800, categoryKey: 'SEEDS', icon: 'seeds' },
    { id: 'CACTUS', price: 1500, categoryKey: 'INTERIOR', icon: 'cactus' },
    { id: 'PRUNER', price: 4500, categoryKey: 'TOOLS', icon: 'pruner' },
    { id: 'HUMUS', price: 1800, categoryKey: 'SUBSTRATES', icon: 'soil' },
    { id: 'LAVENDER', price: 2200, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'ALOE', price: 3200, categoryKey: 'INTERIOR', icon: 'cactus' },
    { id: 'ORCHID', price: 8500, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'ROSE', price: 4200, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'JASMINE', price: 3800, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'LEMON', price: 12500, categoryKey: 'INTERIOR', icon: 'tree' },
    { id: 'POT', price: 5600, categoryKey: 'TOOLS', icon: 'pot' },
    { id: 'GLOVES', price: 1800, categoryKey: 'TOOLS', icon: 'shovel' },
    { id: 'WATERING_CAN', price: 4500, categoryKey: 'TOOLS', icon: 'water' },
    { id: 'FERTILIZER', price: 2100, categoryKey: 'SUBSTRATES', icon: 'water' },
    { id: 'MOWER', price: 85000, categoryKey: 'TOOLS', icon: 'pruner' },
    { id: 'HOSE', price: 7500, categoryKey: 'TOOLS', icon: 'water' },
    { id: 'RAKE', price: 3200, categoryKey: 'TOOLS', icon: 'shovel' },
    { id: 'KENTIA', price: 15000, categoryKey: 'INTERIOR', icon: 'palm' },
    { id: 'SHOVEL', price: 2500, categoryKey: 'TOOLS', icon: 'shovel' },
    { id: 'SOIL', price: 1200, categoryKey: 'SUBSTRATES', icon: 'soil' },
    { id: 'SUNFLOWER', price: 800, categoryKey: 'SEEDS', icon: 'seeds' },
    { id: 'CACTUS', price: 1500, categoryKey: 'INTERIOR', icon: 'cactus' },
    { id: 'PRUNER', price: 4500, categoryKey: 'TOOLS', icon: 'pruner' },
    { id: 'HUMUS', price: 1800, categoryKey: 'SUBSTRATES', icon: 'soil' },
    { id: 'LAVENDER', price: 2200, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'ALOE', price: 3200, categoryKey: 'INTERIOR', icon: 'cactus' },
    { id: 'ORCHID', price: 8500, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'ROSE', price: 4200, categoryKey: 'INTERIOR', icon: 'flower' },
    { id: 'JASMINE', price: 3800, categoryKey: 'INTERIOR', icon: 'flower' }
  ];

  constructor(private translate: TranslateService) {}

  getTranslatedProductName(id: string): string {
    return id ? this.translate.instant('CATALOG.PRODUCTS.' + id) : '';
  }

  filteredProducts = computed(() => {
    let filtered = this.products;
    if (this.selectedCategory() !== 'ALL') {
      filtered = filtered.filter(p => p.categoryKey === this.selectedCategory());
    }
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p => {
        const translatedName = this.getTranslatedProductName(p.id).toLowerCase();
        return translatedName.includes(query);
      });
    }
    return filtered;
  });

  totalPages = computed(() => Math.ceil(this.filteredProducts().length / this.pageSize));

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredProducts().slice(start, end);
  });

  pageArray = computed(() => {
    const total = this.totalPages();
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  onSearchChange() {
    this.currentPage.set(1);
  }

  changeCategory(catId: string) {
    this.selectedCategory.set(catId);
    this.currentPage.set(1);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  orderProduct(product: any) {
    this.selectedProduct.set(product);
    this.showModal.set(true);
  }
}
