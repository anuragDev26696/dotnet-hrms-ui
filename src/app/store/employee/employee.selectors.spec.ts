import { selectAllEmployees, selectEmployeeTotal, selectSearchedEmployee, selectDisplayedEmployees, selectEmployeesLoading, selectEmployeesError, selectSearchLoading, selectSearchError } from './employee.selectors';
import { EmployeeState } from './employee.state';

describe('Employee Selectors', () => {
  const employee1 = {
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

  const employee2 = {
    ...employee1,
    id: '2',
    name: 'Jane',
    email: 'jane@test.com',
  };

  const state: EmployeeState = {
    ids: ['1', '2'],
    entities: {
      '1': employee1,
      '2': employee2,
    },
    adding: false,
    deleteError: null,
    deleting: false,
    employeeError: null,
    employeeLoading: false,
    formError: null,
    updating: false,
    loading: false,
    error: null,
    searchLoading: false,
    searchError: null,
    searchedEmployeeId: null,
  } as EmployeeState;

  const rootState = {
    employees: state,
  };

  it('should select all employees', () => {
    expect(selectAllEmployees(rootState)).toEqual([employee1, employee2]);
  });

  it('should select employee total', () => {
    expect(selectEmployeeTotal(rootState)).toBe(2);
  });

  it('should return null when no employee is searched', () => {
    expect(selectSearchedEmployee(rootState)).toBeNull();
  });

  it('should return searched employee', () => {
    const searchedState = {
      ...state,
      searchedEmployeeId: '1',
    };

    expect(
      selectSearchedEmployee({
        employees: searchedState,
      }),
    ).toEqual(employee1);
  });

  it('should return all employees when search is cleared', () => {
    expect(selectDisplayedEmployees(rootState)).toEqual([employee1, employee2]);
  });

  it('should return only searched employee', () => {
    const searchedState = {
      ...state,
      searchedEmployeeId: '2',
    };

    expect(
      selectDisplayedEmployees({
        employees: searchedState,
      }),
    ).toEqual([employee2]);
  });

  it('should return empty array if searched employee does not exist', () => {
    const searchedState = {
      ...state,
      searchedEmployeeId: '999',
    };

    expect(
      selectDisplayedEmployees({
        employees: searchedState,
      }),
    ).toEqual([]);
  });

  it('should select loading state', () => {
    expect(
      selectEmployeesLoading(rootState),
    ).toBe(false);
  });

  it('should select employee error', () => {
    expect(
      selectEmployeesError(rootState),
    ).toBeNull();
  });

  it('should select search loading', () => {
    expect(
      selectSearchLoading(rootState),
    ).toBe(false);
  });

  it('should select search error', () => {
    expect(
      selectSearchError(rootState),
    ).toBeNull();
  });
});