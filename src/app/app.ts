import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-neutral-900 border-b border-neutral-800 h-14 px-6 flex items-center justify-between">
      <span class="font-mono font-semibold text-white">Angular <span class="text-blue-400">Signals</span></span>
      <nav class="flex gap-2">
        <a routerLink="/input-signal"
           routerLinkActive="text-blue-400 border border-blue-400/40 bg-blue-400/10"
           class="text-gray-500 hover:text-white px-3 py-1.5 text-sm font-semibold rounded-sm transition-all">
          Exercice 1 — input()
        </a>
        <a routerLink="/output-signal"
           routerLinkActive="text-blue-400 border border-blue-400/40 bg-blue-400/10"
           class="text-gray-500 hover:text-white px-3 py-1.5 text-sm font-semibold rounded-sm transition-all">
          Exercice 2 — output()
        </a>
      </nav>
    </header>
    <router-outlet />
  `,
})
export class AppComponent {}