import { createFeatureSelector, createSelector } from '@ngrx/store';

import { countryAdapter } from './country.reducer';
import { CountryState } from './country.state';

export const selectCountryState = createFeatureSelector<CountryState>('countries');

const {selectAll, selectEntities, selectIds, selectTotal} = countryAdapter.getSelectors(selectCountryState);

export const selectAllCountries = selectAll;
export const selectCountryEntities = selectEntities;
export const selectCountryIds = selectIds;
export const selectCountryTotal = selectTotal;
export const selectCountriesLoading = createSelector(selectCountryState, (state) => state.loading);
export const selectCountriesError = createSelector(selectCountryState, (state) => state.error);