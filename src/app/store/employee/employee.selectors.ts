import { createFeatureSelector, createSelector } from "@ngrx/store";
import { EmployeeState } from "./employee.state";
import { employeeAdapter } from "./employee.reducer";

export const selectEmployeeState = createFeatureSelector<EmployeeState>('employees');

const {
  selectAll,
  selectEntities,
  selectIds,
  selectTotal,
} = employeeAdapter.getSelectors(selectEmployeeState);

export const selectAllEmployees = selectAll;

export const selectEmployeeEntities = selectEntities;

export const selectEmployeeIds = selectIds;

export const selectEmployeeTotal = selectTotal;

export const selectEmployeesLoading = createSelector(selectEmployeeState, (state) => state.loading);

export const selectEmployeesError = createSelector(selectEmployeeState, (state) => state.error);

export const selectSearchLoading = createSelector(selectEmployeeState, (state) => state.searchLoading);

export const selectSearchError = createSelector(selectEmployeeState, (state) => state.searchError);

export const selectSearchedEmployeeId = createSelector(selectEmployeeState, (state) => state.searchedEmployeeId);

export const selectSearchedEmployee = createSelector(
  selectEmployeeEntities,
  selectSearchedEmployeeId,
  (entities, id) => (id ? entities[id] ?? null : null),
);

export const selectDisplayedEmployees = createSelector(
  selectAllEmployees,
  selectEmployeeEntities,
  selectSearchedEmployeeId,
  (employees, entities, searchedEmployeeId) => {
    if (!searchedEmployeeId) {
      return employees;
    }

    const employee = entities[searchedEmployeeId];
    return employee ? [employee] : [];
  },
);


export const formError = createSelector(selectEmployeeState, (state) => state.formError);

export const formRequested = createSelector(selectEmployeeState, (state) => state.updating || state.adding);

export const selectDeleting = createSelector(selectEmployeeState, (state) => state.deleting);

export const selectDeleteError = createSelector(selectEmployeeState, (state) => state.deleteError);

export const selectEmployeeById = (id: string) => createSelector(selectEmployeeEntities, (entities) => entities[id] ?? null);

export const selectEmployeeLoading = createSelector(selectEmployeeState, (state) => state.employeeLoading);

export const selectEmployeeError = createSelector(selectEmployeeState, (state) => state.employeeError);