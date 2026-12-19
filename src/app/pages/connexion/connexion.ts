import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  retour = input<string>();

  protected readonly erreur = signal('');

  protected readonly formulaire = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    motDePasse: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  protected get email() {
    return this.formulaire.controls.email;
  }
  protected get motDePasse() {
    return this.formulaire.controls.motDePasse;
  }

  soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();

    if (this.session.connecter(email, motDePasse)) {
      this.erreur.set('');
      this.router.navigateByUrl(this.destination());
    } else {
      this.erreur.set('E-mail ou mot de passe incorrect.');
    }
  }

  private destination(): string {
    const r = this.retour();

    return r && r.startsWith('/') && !r.startsWith('//') ? r : '/evenements';
  }
}