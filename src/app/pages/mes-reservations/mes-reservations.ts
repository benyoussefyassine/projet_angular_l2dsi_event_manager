import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private readonly reservations = inject(Reservations);
  private readonly evenements = inject(Evenements);

  protected readonly lignes = computed(() =>
    this.reservations.mesReservations().flatMap(reservation => {
      const evenement = this.evenements.parId(reservation.evenementId);
      return evenement ? [{ reservation, evenement }] : [];
    })
  );

  annuler(reservationId: number): void {
    this.reservations.annuler(reservationId);
  }
}