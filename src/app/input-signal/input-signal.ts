import { Component } from '@angular/core';
import { CarteMembreComponent } from '../carte-membre/carte-membre';

@Component({
  selector: 'app-input-signal',
  standalone: true,
  imports: [CarteMembreComponent],
  template: `
    <div class="p-6">
      <h1 class="text-xl font-bold text-white mb-1">Exercice 1 — input() Signal</h1>
      <p class="text-gray-500 text-sm mb-6">Le parent passe des données à l'enfant via des input signals.</p>

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        @for (membre of membres; track membre.nom) {
          <app-carte-membre
            [nom]="membre.nom"
            [age]="membre.age"
            [role]="membre.role"
            [actif]="membre.actif"
          />
        }
      </div>
    </div>
  `,
})
export class InputSignalComponent {
  membres = [
    { nom: 'Alice Dupont', age: 28, role: 'Admin', actif: true },
    { nom: 'Kévin Martin', age: 17, role: 'Modérateur', actif: true },
    { nom: 'Laura Chen', age: 34, role: 'Invité', actif: false },
    { nom: 'Tom Legrand', age: 15, role: 'Admin', actif: false },
  ];
}