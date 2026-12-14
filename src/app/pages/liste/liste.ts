import { Component, computed, inject, signal } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly evenements = inject(Evenements);

  protected readonly liste = this.evenements.liste;

  private readonly favorisIds = signal<number[]>([]);
  protected readonly nbFavoris = computed(() => this.favorisIds().length);

  ajouterFavori(evenement: Evenement): void {
    this.favorisIds.update(ids =>
      ids.includes(evenement.id) ? ids : [...ids, evenement.id]
    );
  }
}