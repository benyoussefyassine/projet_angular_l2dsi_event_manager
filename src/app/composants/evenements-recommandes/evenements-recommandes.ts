import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-evenements-recommandes',
  imports: [DatePipe, RouterLink, BadgeCategorie],
  templateUrl: './evenements-recommandes.html',
  styleUrl: './evenements-recommandes.css',
})
export class EvenementsRecommandes {
  evenementId = input.required<number>();

  private readonly evenements = inject(Evenements);

  protected readonly recommandes = computed(() => {
    const courant = this.evenements.parId(this.evenementId());
    if (!courant) return [];

    const maintenant = Date.now();

    return this.evenements
      .liste()
      .filter(
        e =>
          e.id !== courant.id &&
          e.categorie === courant.categorie &&
          e.date.getTime() > maintenant
      )
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, 3);
  });
}