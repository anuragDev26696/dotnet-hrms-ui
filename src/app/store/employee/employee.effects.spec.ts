import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { Actions } from '@ngrx/effects';

import { loadEmployees, loadEmployeesSuccess, loadEmployeesFailure, searchEmployee, searchEmployeeSuccess, searchEmployeeFailure } from './employee.actions';

import { EmployeeEffects } from './employee.effects';
import { EmployeeApiService } from '../../core/services/employee-api';

describe('EmployeeEffects', () => {
  let effects: EmployeeEffects;
  let actions$: Observable<unknown>;
  let apiService: {
    getEmployees: ReturnType<typeof vi.fn>;
    getEmployeeById: ReturnType<typeof vi.fn>;
    createEmployee: ReturnType<typeof vi.fn>;
    updateEmployee: ReturnType<typeof vi.fn>;
    deleteEmployee: ReturnType<typeof vi.fn>;
  };

  const employee = {
    id: '1',
    name: 'John',
    emailId: 'john@test.com',
    email: 'john@test.com',
    mobile: '9876543210',
    country: 'India',
    countryId: '',
    state: 'MP',
    district: 'Bhopal',
    avatar: '',
    createdAt: '',
  };

  beforeEach(() => {
    apiService = {
      getEmployees: vi.fn(),
      getEmployeeById: vi.fn(),
      createEmployee: vi.fn(),
      updateEmployee: vi.fn(),
      deleteEmployee: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        EmployeeEffects,
        {
          provide: EmployeeApiService,
          useValue: apiService,
        },
        {
          provide: Actions,
          useValue: new Observable(),
        },
      ],
    });

    effects = TestBed.inject(EmployeeEffects);
  });

  it('should load employees successfully', async () => {
    apiService.getEmployees.mockReturnValue(of([employee]));

    actions$ = of(loadEmployees());

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [
        EmployeeEffects,
        {
          provide: EmployeeApiService,
          useValue: apiService,
        },
        {
          provide: Actions,
          useValue: actions$,
        },
      ],
    });

    effects = TestBed.inject(EmployeeEffects);

    const result = await new Promise<unknown>((resolve) => {
      effects.loadEmployees$.subscribe(resolve);
    });

    expect(result).toEqual(
      loadEmployeesSuccess({
        employees: [employee],
      }),
    );

    expect(apiService.getEmployees).toHaveBeenCalledTimes(1);
  });

  it('should handle load employees failure', async () => {
    apiService.getEmployees.mockReturnValue(
      throwError(() => new Error('Network error')),
    );

    actions$ = of(loadEmployees());

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [
        EmployeeEffects,
        {
          provide: EmployeeApiService,
          useValue: apiService,
        },
        {
          provide: Actions,
          useValue: actions$,
        },
      ],
    });

    effects = TestBed.inject(EmployeeEffects);

    const result = await new Promise<unknown>((resolve) => {
      effects.loadEmployees$.subscribe(resolve);
    });

    expect(result).toEqual(
      loadEmployeesFailure({
        error: 'Network error',
      }),
    );
  });

  it('should search employee successfully', async () => {
    apiService.getEmployeeById.mockReturnValue(of(employee));

    actions$ = of(searchEmployee({id: '1'}));

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [
        EmployeeEffects,
        {
          provide: EmployeeApiService,
          useValue: apiService,
        },
        {
          provide: Actions,
          useValue: actions$,
        },
      ],
    });

    effects = TestBed.inject(EmployeeEffects);

    const result = await new Promise<unknown>((resolve) => {
      effects.searchEmployee$.subscribe(resolve);
    });

    expect(result).toEqual(searchEmployeeSuccess({employee}));

    expect(apiService.getEmployeeById).toHaveBeenCalledWith('1');
  });

  it('should handle search failure', async () => {
    apiService.getEmployeeById.mockReturnValue(
      throwError(() => ({
        status: 404,
        message: 'Not found',
      })),
    );

    actions$ = of(searchEmployee({id: '999'}));

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [
        EmployeeEffects,
        {
          provide: EmployeeApiService,
          useValue: apiService,
        },
        {
          provide: Actions,
          useValue: actions$,
        },
      ],
    });

    effects = TestBed.inject(EmployeeEffects);

    const result = await new Promise<unknown>((resolve) => {
      effects.searchEmployee$.subscribe(resolve);
    });

    expect(result).toEqual(
      searchEmployeeFailure({
        error: expect.any(String),
      }),
    );
  });
});