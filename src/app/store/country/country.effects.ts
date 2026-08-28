import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { catchError, map, of, switchMap } from 'rxjs';


import {
  loadCountries,
  loadCountriesFailure,
  loadCountriesSuccess,
} from './country.actions';
import { CountryApiService } from '../../core/services/country-api';

@Injectable()
export class CountryEffects {
  private readonly actions$ = inject(Actions);
  private readonly countryApiService = inject(CountryApiService);

  loadCountries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadCountries),

      switchMap(() =>
        this.countryApiService.getCountries().pipe(
          map((countries) => loadCountriesSuccess({ countries })),
          catchError((error) => of(loadCountriesFailure({ error: this.getErrorMessage(error) }))),
        ),
      ),
    ),
  );

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return 'Unable to load countries.';
  }
}