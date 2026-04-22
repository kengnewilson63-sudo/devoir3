import { Component } from '@angular/core';
import { EvaluationComponent } from '../evaluation/evaluation';

@Component({
  selector: 'app-output-signal',
  standalone: true,
  imports: [EvaluationComponent],
  template: `
    <div class="p-6">
      <h1 class="text-xl font-bold text-white mb-1">Exercice 2 — output() Signal</h1>
      <p class="text-gray-500 text-sm mb-6">L'enfant émet la note et l'avis. Le parent écoute et réagit.</p>

      <app-evaluation
        (noteChoisie)="recevoirNote($event)"
        (avisEnvoye)="recevoirAvis($event)"
      />

      @if (derniereNote !== null) {
        <div class="mt-4 p-3 rounded-sm border text-sm font-semibold"
          [class]="derniereNote >= 4 ? 'bg-green-500/12 text-green-400 border-green-500/30'
                 : derniereNote >= 3 ? 'bg-blue-500/12 text-blue-400 border-blue-500/30'
                 : derniereNote >= 2 ? 'bg-orange-500/12 text-orange-400 border-orange-500/30'
                 : 'bg-red-500/12 text-red-400 border-red-500/30'">
          @if (derniereNote >= 4) { Excellent ! Merci pour votre retour positif. }
          @else if (derniereNote >= 3) { Bien. Nous prenons note de vos remarques. }
          @else if (derniereNote >= 2) { Peut mieux faire. Nous allons nous améliorer. }
          @else { Décevant. Nous sommes désolés de votre expérience. }
        </div>
      }

      <div class="mt-6">
        <div class="text-xs font-bold tracking-widest text-gray-500 uppercase mb-3 font-mono">Avis reçus par le parent</div>
        @if (listeAvis.length === 0) {
          <p class="text-xs text-neutral-600 italic">Aucun avis reçu pour l'instant.</p>
        } @else {
          <div class="flex flex-col gap-2">
            @for (avis of listeAvis; track avis.note) {
              <div class="bg-neutral-800 border border-neutral-700 rounded-sm p-3 text-sm text-gray-400">
                <strong class="text-white font-mono text-xs block mb-1">NOTE {{ avis.note }}/5</strong>
                {{ avis.commentaire }}
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class OutputSignalComponent {
  derniereNote: number | null = null;
  listeAvis: { note: number; commentaire: string }[] = [];

  recevoirNote(note: number) {
    this.derniereNote = note;
  }

  recevoirAvis(avis: { note: number; commentaire: string }) {
    this.listeAvis.unshift(avis);
  }
}