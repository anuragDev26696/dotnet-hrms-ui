import { createAction, props } from '@ngrx/store';

import { Employee } from '../../core/models/employee.model';

export const loadEmployees = createAction(
  '[Employee] Load Employees',
);

export const loadEmployeesSuccess = createAction(
  '[Employee] Load Employees Success',
  props<{ employees: Employee[] }>(),
);

export const loadEmployeesFailure = createAction(
  '[Employee] Load Employees Failure',
  props<{ error: string }>(),
);

export const addEmployee = createAction(
  '[Employee] Add Employee',
  props<{ employee: Partial<Employee> }>(),
);

export const addEmployeeSuccess = createAction(
  '[Employee] Add Employee Success',
  props<{ employee: Employee }>(),
);

export const addEmployeeFailure = createAction(
  '[Employee] Add Employee Failure',
  props<{ error: string }>(),
);

export const updateEmployee = createAction(
  '[Employee] Update Employee',
  props<{id: string, employee: Partial<Employee> }>(),
);

export const updateEmployeeSuccess = createAction(
  '[Employee] Update Employee Success',
  props<{ employee: Employee }>(),
);

export const updateEmployeeFailure = createAction(
  '[Employee] Update Employee Failure',
  props<{ error: string }>(),
);

export const deleteEmployee = createAction(
  '[Employee] Delete Employee',
  props<{ id: string }>(),
);

export const deleteEmployeeSuccess = createAction(
  '[Employee] Delete Employee Success',
  props<{ id: string }>(),
);

export const deleteEmployeeFailure = createAction(
  '[Employee] Delete Employee Failure',
  props<{ error: string }>(),
);

export const clearEmployeeSearch = createAction(
  '[Employee] Clear Employee Search',
);

export const searchEmployee = createAction(
  '[Employee] Search Employee',
  props<{ id: string }>(),
);

export const searchEmployeeSuccess = createAction(
  '[Employee] Search Employee Success',
  props<{ employee: Employee }>(),
);

export const searchEmployeeFailure = createAction(
  '[Employee] Search Employee Failure',
  props<{ error: string }>(),
);

export const loadEmployee = createAction(
  '[Employee] Load Employee',
  props<{ id: string }>(),
);

export const loadEmployeeSuccess = createAction(
  '[Employee] Load Employee Success',
  props<{ employee: Employee }>(),
);

export const loadEmployeeFailure = createAction(
  '[Employee] Load Employee Failure',
  props<{ error: string }>(),
);