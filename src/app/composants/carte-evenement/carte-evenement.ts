import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink, BadgeCategorie,EtatPlaces],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  favori = output<Evenement>();
  protected readonly placesRestantes = computed(
  () => this.evenement().capacite - this.evenement().placesReservees
  );
  protected readonly termine = computed(
    () => this.evenement().date.getTime() < Date.now()
  );
}