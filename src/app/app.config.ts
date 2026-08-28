import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { EmployeeEffects } from './store/employee/employee.effects';
import { CountryEffects } from './store/country/country.effects';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideHttpClient } from '@angular/common/http';
import { provideEffects } from '@ngrx/effects';
import { employeeReducer } from './store/employee/employee.reducer';
import { countryReducer } from './store/country/country.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({
      employees: employeeReducer,
      countries: countryReducer,
    }),
    provideHttpClient(),
    provideEffects([EmployeeEffects, CountryEffects]),
  ],
};
