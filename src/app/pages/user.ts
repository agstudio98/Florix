import { Component, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [TranslateModule, CommonModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-24 min-h-[70vh] flex items-center justify-center">
      <div class="w-full max-w-xl glass p-12 md:p-16 rounded-[4rem] space-y-12 transition-all">
        <div class="text-center space-y-4">
           <h1 class="font-viga text-5xl text-gray-900 dark:text-white">{{ 'USER.TITLE' | translate }}</h1>
           <p class="font-redhat text-gray-600 dark:text-gray-400 text-xl">{{ 'USER.LOGIN_DESC' | translate }}</p>
        </div>

        <form (ngSubmit)="login()" class="space-y-6">
          <div class="space-y-2">
            <label class="font-viga ml-6 text-gray-500 uppercase tracking-widest text-xs">Email</label>
            <input type="email" class="w-full px-8 py-5 rounded-3xl bg-gray-50 dark:bg-zinc-800 border-none focus:ring-4 focus:ring-yellow-600/20 text-lg">
          </div>
          <div class="space-y-2">
            <label class="font-viga ml-6 text-gray-500 uppercase tracking-widest text-xs">Password</label>
            <input type="password" class="w-full px-8 py-5 rounded-3xl bg-gray-50 dark:bg-zinc-800 border-none focus:ring-4 focus:ring-yellow-600/20 text-lg">
          </div>

          <button type="submit" class="w-full py-6 rounded-full bg-yellow-600 dark:bg-yellow-400 text-white dark:text-black font-viga text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-yellow-600/20">
            {{ 'NAV.LOGIN' | translate }}
          </button>
        </form>

        <div class="relative flex items-center justify-center">
           <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200 dark:border-zinc-800"></div>
           </div>
           <span class="relative px-6 bg-white dark:bg-[#0a0a0a] text-gray-400 font-viga text-sm uppercase tracking-widest transition-colors duration-300">o</span>
        </div>

        <button (click)="login()" class="w-full py-5 rounded-full border-2 border-gray-100 dark:border-zinc-800 flex items-center justify-center space-x-4 font-viga text-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all">
           <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" class="w-6 h-6" alt="Google">
           <span>{{ 'USER.GOOGLE' | translate }}</span>
        </button>

        <div *ngIf="showAlert()" class="p-6 rounded-3xl bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 text-center animate-bounce">
           <p class="font-viga text-yellow-700 dark:text-yellow-400">{{ 'USER.MAINTENANCE' | translate }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .glass {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(234, 179, 8, 0.1);
    }
  `]
})
export class UserPageComponent {
  showAlert = signal(false);

  login() {
    this.showAlert.set(true);
    setTimeout(() => this.showAlert.set(false), 5000);
  }
}
