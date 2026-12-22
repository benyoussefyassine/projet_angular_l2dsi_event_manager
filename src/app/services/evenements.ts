import { Injectable, signal ,effect} from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { lire, ecrire } from './stockage';



const CLE_EVENEMENTS = 'eventhub.evenements';

type EvenementStocke = Omit<Evenement, 'date'> & { date: string };

function chargerEvenements(): Evenement[] {
  const stockes = lire<EvenementStocke[]>(CLE_EVENEMENTS);
  return stockes
    ? stockes.map(e => ({ ...e, date: new Date(e.date) }))
    : EVENEMENTS_INITIAUX;
}

export type DonneesEvenement = Omit<Evenement, 'id' | 'placesReservees'>;

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>(chargerEvenements());
  readonly liste = this._liste.asReadonly();
  constructor() {
  effect(() => ecrire(CLE_EVENEMENTS, this._liste()));
}
  parId(id: number): Evenement | undefined {
    return this._liste().find(e => e.id === id);
  }

  ajouter(donnees: DonneesEvenement): Evenement {
    const nouveau: Evenement = {
      ...donnees,
      id: Math.max(0, ...this._liste().map(e => e.id)) + 1,
      placesReservees: 0,
    };
    this._liste.update(liste => [...liste, nouveau]);
    return nouveau;
  }

  modifierPlaces(id: number, delta: number): void {
    this._liste.update(liste =>
      liste.map(e => (e.id === id ? { ...e, placesReservees: e.placesReservees + delta } : e))
    );
  }
}