import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nomComplet: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valeur = String(control.value ?? '').trim();
  if (!valeur) return null; 

  const mots = valeur.split(/\s+/);
  return mots.length >= 2 ? null : { nomComplet: true };
};