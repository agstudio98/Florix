import { Component, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [TranslateModule, CommonModule, FormsModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
      <!-- History Section -->
      <div class="lg:col-span-1 space-y-8">
        <h2 class="font-viga text-3xl">{{ 'SUPPORT.HISTORY' | translate }}</h2>
        <div class="space-y-4">
          <div *ngFor="let h of history" class="p-6 rounded-3xl bg-yellow-50 dark:bg-zinc-900 border border-yellow-100 dark:border-yellow-900">
            <div class="flex justify-between items-start mb-2">
              <span class="text-xs font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-widest">{{h.id}}</span>
              <span class="text-xs text-gray-400">{{h.date}}</span>
            </div>
            <p class="font-viga text-lg">{{h.title}}</p>
            <div class="mt-4 flex items-center space-x-2">
               <span class="w-2 h-2 rounded-full" [class.bg-green-500]="h.status === 'Resuelto'" [class.bg-yellow-500]="h.status === 'En curso'"></span>
               <span class="text-sm font-bold">{{h.status}}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Chat Section -->
      <div class="lg:col-span-2 space-y-8 flex flex-col h-[700px]">
        <h2 class="font-viga text-3xl">{{ 'SUPPORT.CHAT' | translate }}</h2>
        <div class="flex-grow glass rounded-[3rem] p-8 overflow-y-auto space-y-6 flex flex-col">
          <div *ngFor="let m of messages" class="max-w-[80%] p-6 rounded-[2rem]"
            [class.self-end]="m.role === 'user'"
            [class.bg-yellow-600]="m.role === 'user'"
            [class.text-white]="m.role === 'user'"
            [class.self-start]="m.role === 'bot'"
            [class.bg-gray-100]="m.role === 'bot'"
            [class.dark:bg-zinc-800]="m.role === 'bot'"
          >
            <p class="font-redhat leading-relaxed">{{m.text}}</p>
          </div>
        </div>

        <div class="relative">
          <input 
            type="text" 
            [(ngModel)]="newMessage"
            (keyup.enter)="sendMessage()"
            [placeholder]="'SUPPORT.PLACEHOLDER' | translate"
            class="w-full pl-8 pr-24 py-6 rounded-full bg-white dark:bg-zinc-900 border-2 border-yellow-100 dark:border-yellow-900 focus:ring-4 focus:ring-yellow-600/20 text-lg transition-all"
          >
          <button 
            (click)="sendMessage()"
            class="absolute right-3 top-3 bottom-3 px-8 rounded-full bg-yellow-600 dark:bg-yellow-400 text-white dark:text-black font-viga hover:scale-105 transition-all"
          >
            {{ 'SUPPORT.SEND' | translate }}
          </button>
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
export class SupportPageComponent {
  newMessage = '';
  history = [
    { id: '#1024', date: '12/03/2026', title: 'Pedido no recibido', status: 'Resuelto' },
    { id: '#1056', date: '25/03/2026', title: 'Planta en mal estado', status: 'En curso' }
  ];

  messages = [
    { role: 'bot', text: 'Hola! Soy FlorixBot. ¿En qué puedo ayudarte hoy?' },
    { role: 'user', text: 'Hola, tengo una duda sobre mi pedido #1056' }
  ];

  sendMessage() {
    if (!this.newMessage.trim()) return;
    this.messages.push({ role: 'user', text: this.newMessage });
    this.newMessage = '';
    
    setTimeout(() => {
      this.messages.push({ role: 'bot', text: 'Un agente se comunicará contigo a la brevedad. Gracias por tu paciencia.' });
    }, 1000);
  }
}
