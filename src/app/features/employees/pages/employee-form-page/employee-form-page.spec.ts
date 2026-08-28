import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { EmployeeFormPage } from './employee-form-page';
import { provideMockStore, MockStore } from '@ngrx/store/testing';

describe('EmployeeFormPage', () => {
  let component: EmployeeFormPage;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EmployeeFormPage],
      providers: [
        provideRouter([]),
        provideStore(),
      ],
    });

    const fixture = TestBed.createComponent(EmployeeFormPage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('form validation', () => {
    it('should initially be invalid', () => {
      expect(component.employeeForm.invalid).toBe(true);
    });

    it('should require name', () => {
      const control = component.employeeForm.controls.name;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should reject name longer than 100 characters', () => {
      const control = component.employeeForm.controls.name;
      control.setValue('a'.repeat(101));
      expect(control.hasError('maxlength'),).toBe(true);
    });

    it('should require email', () => {
      const control = component.employeeForm.controls.email;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should reject invalid email', () => {
      const control = component.employeeForm.controls.email;
      control.setValue('invalid-email');
      expect(control.hasError('email')).toBe(true);
    });

    it('should accept valid email', () => {
      const control = component.employeeForm.controls.email;
      control.setValue('john@test.com');
      expect(control.valid).toBe(true);
    });

    it('should reject invalid mobile', () => {
      const control = component.employeeForm.controls.mobile;
      control.setValue('12345');
      expect(control.hasError('pattern')).toBe(true);
    });

    it('should accept exactly 10 digit mobile', () => {
      const control = component.employeeForm.controls.mobile;
      control.setValue('9876543210');
      expect(control.valid).toBe(true);
    });

    it('should require country', () => {
      const control = component.employeeForm.controls.countryId;
      control.setValue('');
      expect(control.hasError('required'),).toBe(true);
    });

    it('should require state', () => {
      const control = component.employeeForm.controls.state;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should require district', () => {
      const control = component.employeeForm.controls.district;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });
  });
});

describe('EmployeeFormPage - submit', () => {
  let store: MockStore;
  let component: EmployeeFormPage;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EmployeeFormPage],
      providers: [
        provideRouter([]),
        provideMockStore(),
      ],
    });

    const fixture = TestBed.createComponent(EmployeeFormPage);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
  });

  it('should mark form as touched when invalid', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    component.onSubmit();
    expect(component.employeeForm.touched).toBe(true);
    expect(dispatchSpy).not.toHaveBeenCalled();
  });

  it('should dispatch addEmployee for add mode', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');

    component.employeeForm.setValue({
      name: 'John Doe',
      email: 'john@test.com',
      mobile: '9876543210',
      countryId: '1',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
    });

    component.onSubmit();

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: '[Employee] Add Employee',
      }),
    );
  });
});