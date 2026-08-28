import { EntityAdapter, createEntityAdapter } from "@ngrx/entity";
import { Employee } from "../../core/models/employee.model";
import { EmployeeState } from "./employee.state";
import { createReducer, on } from "@ngrx/store";
import { loadEmployees, loadEmployeesSuccess, loadEmployeesFailure, addEmployee, addEmployeeSuccess, addEmployeeFailure, updateEmployee, updateEmployeeSuccess, updateEmployeeFailure, deleteEmployee, deleteEmployeeSuccess, deleteEmployeeFailure, searchEmployee, searchEmployeeSuccess, searchEmployeeFailure, clearEmployeeSearch, loadEmployeeFailure, loadEmployeeSuccess, loadEmployee } from "./employee.actions";

export const employeeAdapter: EntityAdapter<Employee> = createEntityAdapter<Employee>({ selectId: (employee) => employee.id });

const initialState: EmployeeState = employeeAdapter.getInitialState({
  loading: false,
  error: null,
  searchLoading: false,
  searchError: null,
  searchedEmployeeId: null,
  adding: false,
  formError: null,
  updating: false,
  deleting: false,
  deleteError: null,
  employeeLoading: false,
  employeeError: null,
});

export const employeeReducer = createReducer(
  initialState,
  on(loadEmployees, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(loadEmployeesSuccess, (state, { employees }) =>
    employeeAdapter.setAll(employees, {
      ...state,
      loading: false,
      error: null,
    })
  ),

  on(loadEmployeesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(searchEmployee, (state, { id }) => ({
    ...state,
    searchLoading: true,
    searchError: null,
    searchedEmployeeId: id,
  })),

  on(searchEmployeeSuccess, (state, { employee }) => employeeAdapter.upsertOne(employee, {
    ...state,
    searchLoading: false,
    searchError: null,
    searchedEmployeeId: employee.id
  })),

  on(searchEmployeeFailure, (state, { error }) => ({
    ...state,
    searchLoading: false,
    searchError: error,
    searchedEmployeeId: null,
  })),
  
  on(clearEmployeeSearch, (state) => ({
    ...state,
    searchLoading: false,
    searchError: null,
    searchedEmployeeId: null,
  })),

  on(addEmployee, (state) => ({
    ...state,
    adding: true,
    formError: null,
  })),

  on(addEmployeeSuccess, (state, { employee }) =>
    employeeAdapter.addOne(employee, {
      ...state,
      adding: false,
      formError: null,
    })
  ),

  on(addEmployeeFailure, (state, { error }) => ({
    ...state,
    adding: false,
    formError: error,
  })),

  on(updateEmployee, (state) => ({
    ...state,
    updating: true,
    formError: null,
  })),

  on(updateEmployeeSuccess, (state, { employee }) =>
    employeeAdapter.updateOne(
      { id: employee.id, changes: employee },
      {
        ...state,
        updating: false,
        formError: null,
      }
    )
  ),

  on(updateEmployeeFailure, (state, { error }) => ({
    ...state,
    updating: false,
    formError: error,
  })),

  on(deleteEmployee, (state) => ({
    ...state,
    deleting: true,
    deleteError: null,
  })),

  on(deleteEmployeeSuccess, (state, { id }) =>
    employeeAdapter.removeOne(id, {
      ...state,
      deleting: false,
      deleteError: null,
    })
  ),

  on(deleteEmployeeFailure, (state, { error }) => ({
    ...state,
    deleting: false,
    deleteError: error,
  })),

  on(loadEmployee, (state) => ({
    ...state,
    employeeLoading: true,
    employeeError: null,
  })),

  on(loadEmployeeSuccess, (state, { employee }) =>
    employeeAdapter.upsertOne(employee, {
      ...state,
      employeeLoading: false,
      employeeError: null,
    }),
  ),

  on(loadEmployeeFailure, (state, { error }) => ({
    ...state,
    employeeLoading: false,
    employeeError: error,
  })),
);