import { createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';

import { Country } from '../../core/models/country.model';
import { loadCountries, loadCountriesFailure, loadCountriesSuccess } from './country.actions';
import { CountryState } from './country.state';

export const countryAdapter: EntityAdapter<Country> =
  createEntityAdapter<Country>({
    selectId: (country) => country.id,
  });

export const initialState: CountryState =
  countryAdapter.getInitialState({
    loading: false,
    error: null,
  });

export const countryReducer = createReducer(
  initialState,

  on(loadCountries, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(loadCountriesSuccess, (state, { countries }) =>
    countryAdapter.setAll(countries, {
      ...state,
      loading: false,
      error: null,
    }),
  ),

  on(loadCountriesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
);