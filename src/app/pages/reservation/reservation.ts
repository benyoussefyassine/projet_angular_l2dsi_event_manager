import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { EtatPlaces } from '../../pipes/etat-places-pipe';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

const VALIDATEURS_PLACES = [Validators.required, Validators.min(1), Validators.max(4)];

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink, EtatPlaces],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation {
  id = input.required<string>();

  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  protected readonly evenement = computed(() =>
    this.evenements.parId(Number(this.id()))
  );

  protected readonly placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  protected readonly motif = computed(() => {
    const e = this.evenement();
     if (!e) return 'Événement introuvable.';
    if (e.date.getTime() < Date.now()) return 'Cet événement est terminé.';
    if (this.placesRestantes() <= 0) return 'Cet événement est complet.';
    if (this.reservations.estDejaInscrit(e.id)) return 'Vous êtes déjà inscrit à cet événement.';
    return '';
  });

  protected readonly peutReserver = computed(() => this.motif() === '');


  protected readonly confirmation = signal<number | null>(null);

  protected readonly formulaire = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl<number | null>(1, VALIDATEURS_PLACES),
    reglement: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  constructor() {
    effect(() => {
      const restantes = this.placesRestantes();
      const controle = this.formulaire.controls.nbPlaces;
      controle.setValidators([...VALIDATEURS_PLACES, placesDisponibles(restantes)]);
      controle.updateValueAndValidity();
    });
  }

  protected get nom() { return this.formulaire.controls.nom; }
  protected get telephone() { return this.formulaire.controls.telephone; }
  protected get nbPlaces() { return this.formulaire.controls.nbPlaces; }
  protected get reglement() { return this.formulaire.controls.reglement; }

  soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const e = this.evenement();
    if (!e || !this.peutReserver()) return;

    const { telephone, nbPlaces } = this.formulaire.getRawValue();
    const reservation = this.reservations.reserver(e.id, Number(nbPlaces), telephone);

    if (reservation) {
      this.confirmation.set(reservation.nbPlaces);
    }
  }
}