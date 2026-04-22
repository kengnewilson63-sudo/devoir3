import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-evaluation',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="max-w-md">
      <div class="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2 font-mono">Donnez une note (1 à 5)</div>
      <div class="flex gap-2 mb-4">
        @for (n of [1,2,3,4,5]; track n) {
          <button
            (click)="choisirNote(n)"
            [class]="noteSelectionnee === n
              ? 'w-10 h-10 border rounded-sm text-orange-400 border-orange-400/40 bg-orange-400/10 font-bold'
              : 'w-10 h-10 border rounded-sm border-neutral-700 bg-neutral-800 text-gray-500 hover:text-orange-400 hover:border-orange-400/40'">
            {{ n }}
          </button>
        }
      </div>

      <div class="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2 font-mono">Votre commentaire</div>
      <textarea
        [(ngModel)]="commentaire"
        placeholder="Dites-nous ce que vous pensez..."
        class="w-full bg-neutral-800 border border-neutral-700 rounded-sm p-2.5 text-sm text-white outline-none focus:border-blue-400 resize-y min-h-16">
      </textarea>

      <button
        (click)="envoyerAvis()"
        class="mt-3 bg-blue-400 text-black font-bold px-5 py-2 text-sm rounded-sm hover:opacity-90">
        Envoyer l'avis
      </button>
    </div>
  `,
})
export class EvaluationComponent {
  noteSelectionnee: number | null = null;
  commentaire: string = '';

  noteChoisie = output<number>();
  avisEnvoye = output<{ note: number; commentaire: string }>();

  choisirNote(n: number) {
    this.noteSelectionnee = n;
    this.noteChoisie.emit(n);
  }

  envoyerAvis() {
    if (!this.noteSelectionnee || !this.commentaire.trim()) return;
    this.avisEnvoye.emit({ note: this.noteSelectionnee, commentaire: this.commentaire });
    this.noteSelectionnee = null;
    this.commentaire = '';
  }
}