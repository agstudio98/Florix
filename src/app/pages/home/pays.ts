import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-screen flex items-center justify-center py-24">
      <div class="bg-yellow-50 dark:bg-yellow-950/30 rounded-[4rem] p-24 text-center space-y-16 transition-colors w-full">
        <h2 class="font-viga text-5xl text-gray-900 dark:text-white">{{ 'HOME.PAYS.TITLE' | translate }}</h2>
        
        <div class="flex flex-wrap justify-center gap-16 grayscale opacity-50 dark:invert">
           <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" class="h-12" alt="Visa">
           <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" class="h-12" alt="Mastercard">
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" class="h-12" alt="Paypal">
           <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_Mercado_Pago.png" class="h-12" alt="Mercado Pago">
        </div>

        <div class="bg-yellow-600 dark:bg-yellow-400 text-white dark:text-black font-viga text-2xl py-6 px-12 rounded-3xl inline-block shadow-xl">
          {{ 'HOME.PAYS.OFFER' | translate }}
        </div>
      </div>
    </section>
  `
})
export class PaymentsComponent {}
