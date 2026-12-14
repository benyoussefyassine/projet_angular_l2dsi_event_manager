import { ApplicationConfig, provideBrowserGlobalErrorListeners ,LOCALE_ID } from '@angular/core';
import { provideRouter,withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr);
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,withComponentInputBinding()),
    { provide: LOCALE_ID, useValue: 'fr' },
  ]
};
