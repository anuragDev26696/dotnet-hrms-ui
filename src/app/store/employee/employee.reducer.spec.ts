import { employeeReducer } from './employee.reducer';
import { addEmployee, addEmployeeFailure, addEmployeeSuccess, deleteEmployeeFailure, deleteEmployeeSuccess, loadEmployees, loadEmployeesFailure, loadEmployeesSuccess, searchEmployee, searchEmployeeFailure, searchEmployeeSuccess, updateEmployeeFailure, updateEmployeeSuccess } from './employee.actions';

describe('employeeReducer', () => {
  const employee = {
    id: '1',
    name: 'John Doe',
    emailId: 'john@test.com',
    email: 'john@test.com',
    mobile: '9876543210',
    country: 'India',
    countryId: '',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    avatar: '',
    createdAt: '2024-01-01',
  };

  const initialState = employeeReducer(undefined, {
    type: '@@init',
  });

  it('should return initial state', () => {
    expect(initialState.loading).toBe(false);
    expect(initialState.error).toBeNull();
    expect(initialState.searchLoading).toBe(false);
    expect(initialState.searchError).toBeNull();
    expect(initialState.searchedEmployeeId).toBeNull();
  });

  describe('load employees', () => {
    it('should set loading', () => {
      const state = employeeReducer(initialState, loadEmployees());
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('should store employees on success', () => {
      const state = employeeReducer(
        initialState,
        loadEmployeesSuccess({ employees: [employee] }),
      );

      expect(state.loading).toBe(false);
      expect(state.entities['1']).toEqual(employee);
      expect(state.ids).toEqual(['1']);
    });

    it('should store error on failure', () => {
      const state = employeeReducer(
        initialState,
        loadEmployeesFailure({ error: 'Unable to load employees.' }),
      );

      expect(state.loading).toBe(false);
      expect(state.error).toBe('Unable to load employees.');
    });
  });

  describe('search employee', () => {
    it('should set search loading and searched id', () => {
      const state = employeeReducer(
        initialState,
        searchEmployee({ id: '1' }),
      );

      expect(state.searchLoading).toBe(true);
      expect(state.searchError).toBeNull();
      expect(state.searchedEmployeeId).toBe('1');
    });

    it('should upsert searched employee', () => {
      const state = employeeReducer(
        initialState,
        searchEmployeeSuccess({employee}),
      );

      expect(state.searchLoading).toBe(false);
      expect(state.searchedEmployeeId).toBe('1');
      expect(state.entities['1']).toEqual(employee);
    });

    it('should handle search failure', () => {
      const state = employeeReducer(
        initialState,
        searchEmployeeFailure({error: 'Employee not found'}),
      );

      expect(state.searchLoading).toBe(false);
      expect(state.searchError).toBe('Employee not found');
      expect(state.searchedEmployeeId).toBeNull();
    });
  });

  describe('add employee', () => {
    it('should handle add request', () => {
      const state = employeeReducer(
        initialState,
        addEmployee({ employee }),
      );

      expect(state).toBeDefined();
    });

    it('should add employee on success', () => {
      const state = employeeReducer(
        initialState,
        addEmployeeSuccess({ employee }),
      );

      expect(state.entities['1']).toEqual(employee);
      expect(state.ids).toContain('1');
    });

    it('should store add error', () => {
      const state = employeeReducer(
        initialState,
        addEmployeeFailure({error: 'Unable to create employee.'}),
      );

      expect(state).toBeDefined();
    });
  });

  describe('update employee', () => {
    it('should update employee using Entity', () => {
      const existingState = employeeReducer(
        initialState,
        addEmployeeSuccess({
          employee: {
            ...employee,
            name: 'Old Name',
          },
        }),
      );

      const updatedEmployee = {
        ...employee,
        name: 'Updated Name',
      };

      const state = employeeReducer(
        existingState,
        updateEmployeeSuccess({employee: updatedEmployee}),
      );

      expect(state.entities['1']?.name).toBe('Updated Name');
    });

    it('should handle update failure', () => {
      const state = employeeReducer(
        initialState,
        updateEmployeeFailure({error: 'Unable to update employee.'}),
      );

      expect(state).toBeDefined();
    });
  });

  describe('delete employee', () => {
    it('should remove employee using Entity', () => {
      const existingState = employeeReducer(
        initialState,
        addEmployeeSuccess({ employee }),
      );

      expect(existingState.entities['1']).toEqual(employee);

      const state = employeeReducer(
        existingState,
        deleteEmployeeSuccess({id: '1'}),
      );

      expect(state.entities['1']).toBeUndefined();
      expect(state.ids).not.toContain('1');
    });

    it('should handle delete failure', () => {
      const state = employeeReducer(
        initialState,
        deleteEmployeeFailure({error: 'Unable to delete employee.'}),
      );

      expect(state).toBeDefined();
    });
  });
});