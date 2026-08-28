import { Injectable, inject } from "@angular/core";
import { Actions } from "@ngrx/effects";
import { EmployeeApiService } from "../../core/services/employee-api";
import { loadEmployeesFailure, loadEmployees, loadEmployeesSuccess, searchEmployee, searchEmployeeSuccess, searchEmployeeFailure, addEmployee, addEmployeeSuccess, addEmployeeFailure, updateEmployee, updateEmployeeSuccess, updateEmployeeFailure, deleteEmployeeFailure, deleteEmployeeSuccess, deleteEmployee, loadEmployee, loadEmployeeFailure, loadEmployeeSuccess } from "./employee.actions";
import { createEffect, ofType } from "@ngrx/effects";
import { switchMap, map, catchError, of, exhaustMap, tap, filter } from "rxjs";
import { Router } from "@angular/router";

@Injectable()
export class EmployeeEffects {
  private readonly actions$ = inject(Actions);
  private readonly employeeApiService = inject(EmployeeApiService);
  private readonly router = inject(Router);

  loadEmployees$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadEmployees),
      switchMap(() =>
        this.employeeApiService.getEmployees().pipe(
          map((employees) => loadEmployeesSuccess({ employees })),
          catchError((error) => of(loadEmployeesFailure({ error: this.getErrorMessage(error) })))
        )
      )
    )
  );
  
  loadEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadEmployee),
      switchMap(({id}) =>
        this.employeeApiService.getEmployeeById(id).pipe(
          map((employee) => loadEmployeeSuccess({ employee })),
          catchError((error) => of(loadEmployeeFailure({ error: this.getErrorMessage(error) })))
        )
      )
    )
  );

  searchEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(searchEmployee),
      switchMap(({ id }) =>
        this.employeeApiService.getEmployeeById(id).pipe(
          map((employee) => searchEmployeeSuccess({ employee })),
          catchError((error) => of(searchEmployeeFailure({error: this.getErrorMessage(error)}))),
        ),
      ),
    ),
  );

  addEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addEmployee),
      exhaustMap(({ employee }) =>
        this.employeeApiService.createEmployee(employee).pipe(
          map((employee) => addEmployeeSuccess({ employee })),
          catchError((error) => of(addEmployeeFailure({error: this.getErrorMessage(error)}))),
        ),
      ),
    ),
  );

  updateEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateEmployee),
      exhaustMap(({ id, employee }) => this.employeeApiService.updateEmployee(id, employee).pipe(
        map((employee) => updateEmployeeSuccess({ employee })),
        catchError((error) => of(updateEmployeeFailure({error: this.getErrorMessage(error)}))),
      )),
    ),
  );

  successNavigate$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addEmployeeSuccess, updateEmployeeSuccess),
      tap(() => {
        this.router.navigate(['/']);
      }),
    ),
    { dispatch: false },
  );

  deleteEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteEmployee),
      exhaustMap(({ id }) => this.employeeApiService.deleteEmployee(id).pipe(
        map(() => deleteEmployeeSuccess({ id })),
        catchError((error) => of(deleteEmployeeFailure({error: this.getErrorMessage(error)}))),
      )),
    ),
  );

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    return 'Something went wrong. Please try again.';
  }
}