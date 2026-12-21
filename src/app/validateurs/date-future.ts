import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const dateFuture: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valeur = control.value;
  if (!valeur) return null;

  const date = new Date(valeur);
  if (isNaN(date.getTime())) return { dateFuture: true };

  return date.getTime() > Date.now() ? null : { dateFuture: true };
};