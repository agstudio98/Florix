import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-screen flex flex-col justify-center py-24 space-y-20">
      <h2 class="font-viga text-5xl">{{ 'HOME.EVENTS.TITLE' | translate }}</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="relative rounded-3xl overflow-hidden h-96 group">
          <img src="https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&q=80&w=800" class="w-full h-full object-cover" alt="Workshop">
          <div class="absolute inset-0 bg-black/40 p-12 flex flex-col justify-end">
            <h3 class="font-viga text-3xl text-white">{{ 'HOME.EVENTS.WORKSHOP' | translate }}</h3>
            <p class="text-white/80 font-redhat mt-2">15 de Mayo, 2026</p>
          </div>
        </div>

        <div class="relative rounded-3xl overflow-hidden h-96 group">
          <img src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800" class="w-full h-full object-cover" alt="Sale">
          <div class="absolute inset-0 bg-black/40 p-12 flex flex-col justify-end">
            <h3 class="font-viga text-3xl text-white">{{ 'HOME.EVENTS.SALE' | translate }}</h3>
            <p class="text-white/80 font-redhat mt-2">20 de Junio, 2026</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class EventsComponent {}
