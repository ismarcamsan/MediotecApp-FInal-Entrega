import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// Módulos necesarios para la aplicación
import { provideHttpClient, withFetch } from '@angular/common/http'; 

export const appConfig: ApplicationConfig = {
  providers: [
    // 1. Habilita el módulo de enrutamiento (app.routes.ts)
    provideRouter(routes), 
    // 2. Habilita el módulo HTTP para hablar con el Backend.
    provideHttpClient(withFetch()), 
  ]
};