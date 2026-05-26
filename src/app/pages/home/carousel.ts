import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="min-h-screen flex items-center py-24 max-w-7xl mx-auto px-4 w-full">
      <div class="relative h-[600px] w-full rounded-3xl overflow-hidden group shadow-2xl">
        <div 
          class="flex transition-transform duration-700 ease-out h-full"
          [style.transform]="'translateX(-' + currentIndex() * 100 + '%)'"
        >
          <div *ngFor="let img of images" class="min-w-full h-full relative">
            <img [src]="img" class="w-full h-full object-cover" alt="Florix Plants">
            <div class="absolute inset-0 bg-black/30 flex items-end p-12">
              <div class="glass p-6 rounded-2xl max-w-lg">
                 <p class="text-white text-xl font-viga">Nuestra pasión por lo verde</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <button (click)="prev()" class="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 opacity-0 group-hover:opacity-100 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button (click)="next()" class="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 opacity-0 group-hover:opacity-100 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>

        <!-- Dots -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          <button 
            *ngFor="let img of images; let i = index" 
            (click)="currentIndex.set(i)"
            class="w-3 h-3 rounded-full transition-all"
            [class.bg-white]="currentIndex() === i"
            [class.bg-white/30]="currentIndex() !== i"
          ></button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .glass {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
  `]
})
export class CarouselComponent {
  images = [
    'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1470058869958-2a77a6711758?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1200'
  ];

  currentIndex = signal(0);

  next() {
    this.currentIndex.update(i => (i + 1) % this.images.length);
  }

  prev() {
    this.currentIndex.update(i => (i - 1 + this.images.length) % this.images.length);
  }
}
