import { Component, input } from '@angular/core';

@Component({
  selector: 'app-carte-membre',
  standalone: true,
  template: `
    <div class="bg-neutral-800 border border-neutral-700 rounded p-4">
      <div class="font-bold text-white mb-2">{{ nom() }}</div>

      @if (role() === 'Admin') {
        <span class="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30">Admin</span>
      } @else if (role() === 'Modérateur') {
        <span class="text-xs font-bold px-2 py-0.5 rounded bg-orange-500/15 text-orange-400 border border-orange-500/30">Modérateur</span>
      } @else {
        <span class="text-xs font-bold px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/10">Invité</span>
      }

      <div class="text-xs font-mono mt-2 text-gray-500">
        {{ age() }} ans —
        @if (age() >= 18) {
          <span class="text-green-400">Majeur</span>
        } @else {
          <span class="text-red-400">Mineur</span>
        }
      </div>

      <div class="flex items-center gap-1.5 mt-2 text-xs">
        @if (actif()) {
          <span class="w-2 h-2 rounded-full bg-green-500"></span>
          <span class="text-green-400">Actif</span>
        } @else {
          <span class="w-2 h-2 rounded-full bg-red-500"></span>
          <span class="text-red-400">Inactif</span>
        }
      </div>
    </div>
  `,
})
export class CarteMembreComponent {
  nom = input.required<string>();
  age = input.required<number>();
  role = input<string>('Invité');
  actif = input<boolean>(true);
}