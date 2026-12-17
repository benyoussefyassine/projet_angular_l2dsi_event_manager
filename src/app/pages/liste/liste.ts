import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorie, Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements-pipe';
import { CritereTri, TriEvenements } from '../../pipes/tri-evenements-pipe';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement, FormsModule, FiltreEvenements, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly evenements = inject(Evenements);

  protected readonly liste = this.evenements.liste;

  protected readonly recherche = signal('');
  protected readonly categorie = signal<Categorie | 'toutes'>('toutes');
  protected readonly tri = signal<CritereTri>('dateAsc');

  private readonly favorisIds = signal<number[]>([]);
  protected readonly nbFavoris = computed(() => this.favorisIds().length);

  ajouterFavori(evenement: Evenement): void {
    this.favorisIds.update(ids =>
      ids.includes(evenement.id) ? ids : [...ids, evenement.id]
    );
  }
}