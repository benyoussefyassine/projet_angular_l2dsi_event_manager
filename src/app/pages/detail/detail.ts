import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places-pipe';
import { EvenementsRecommandes } from '../../composants/evenements-recommandes/evenements-recommandes';
@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces,EvenementsRecommandes],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  id = input.required<string>();

  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);

  protected readonly evenement = computed(() =>
    this.evenements.parId(Number(this.id()))
  );

  protected readonly placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  protected readonly taux = computed(() => {
    const e = this.evenement();
    return e ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });

  protected readonly termine = computed(() => {
    const e = this.evenement();
    return e ? e.date.getTime() < Date.now() : false;
  });

  protected readonly complet = computed(() => this.placesRestantes() <= 0);

  protected readonly dejaInscrit = computed(() => {
    const e = this.evenement();
    return e ? this.reservations.estDejaInscrit(e.id) : false;
  });
}