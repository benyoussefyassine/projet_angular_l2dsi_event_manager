import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'dateAsc' | 'dateDesc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], critere: CritereTri): Evenement[] {
    const copie = [...evenements]; 

    switch (critere) {
      case 'dateAsc':
        return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'dateDesc':
        return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':
        return copie.sort(
          (a, b) =>
            b.capacite - b.placesReservees - (a.capacite - a.placesReservees)
        );
    }
  }
}