import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { DonneesEvenement, Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);

  protected readonly formulaire = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', { nonNullable: true }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, dateFuture],
    }),
    capacite: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^\d+$/),
    ]),
    gratuit: new FormControl(true, { nonNullable: true }),
  });

  protected get titre() { return this.formulaire.controls.titre; }
  protected get description() { return this.formulaire.controls.description; }
  protected get club() { return this.formulaire.controls.club; }
  protected get lieu() { return this.formulaire.controls.lieu; }
  protected get date() { return this.formulaire.controls.date; }
  protected get capacite() { return this.formulaire.controls.capacite; }

  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const v = this.formulaire.getRawValue();

    const donnees: DonneesEvenement = {
      titre: v.titre.trim(),
      description: v.description.trim(),
      categorie: v.categorie,
      club: v.club.trim(),
      lieu: v.lieu.trim(),
      date: new Date(v.date),
      capacite: Number(v.capacite),
      gratuit: v.gratuit,
    };

    const nouveau = this.evenements.ajouter(donnees);
    this.router.navigate(['/evenements', nouveau.id]);
  }
}