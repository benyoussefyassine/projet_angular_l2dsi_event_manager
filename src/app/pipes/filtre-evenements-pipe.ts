import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: Categorie | 'toutes'
  ): Evenement[] {
    const terme = recherche.trim().toLowerCase();

    return evenements.filter(e => {
      const texteOk =
        !terme ||
        e.titre.toLowerCase().includes(terme) ||
        e.club.toLowerCase().includes(terme);
      const categorieOk = categorie === 'toutes' || e.categorie === categorie;
      return texteOk && categorieOk;
    });
  }
}