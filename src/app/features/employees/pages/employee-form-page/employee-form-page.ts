import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectAllCountries, selectCountriesError, selectCountriesLoading } from '../../../../store/country/country.selector';
import { loadCountries } from '../../../../store/country/country.actions';
import { formError, formRequested, selectEmployeeById, selectEmployeeError, selectEmployeeLoading } from '../../../../store/employee/employee.selectors';
import { addEmployee, loadEmployee, updateEmployee } from '../../../../store/employee/employee.actions';

@Component({
  selector: 'app-employee-form-page',
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatProgressSpinnerModule ],
  templateUrl: './employee-form-page.html',
  styleUrl: './employee-form-page.scss',
})
export class EmployeeFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly store = inject(Store);

  readonly countries = this.store.selectSignal(selectAllCountries);
  readonly countriesLoading = this.store.selectSignal(selectCountriesLoading);
  readonly countriesError = this.store.selectSignal(selectCountriesError);
  readonly isRequested = this.store.selectSignal(formRequested);
  readonly formError = this.store.selectSignal(formError);
  readonly employeeLoading = this.store.selectSignal(selectEmployeeLoading);
  readonly employeeError = this.store.selectSignal(selectEmployeeError);

  readonly employeeId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = !!this.employeeId;
  readonly employeeForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)],],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    countryId: ['', [Validators.required]],
    state: ['', [Validators.required, Validators.maxLength(100)]],
    district: ['', [Validators.required, Validators.maxLength(100)]],
  });
  readonly employee = this.employeeId ? this.store.selectSignal(selectEmployeeById(this.employeeId)) : signal(null);
  

  constructor() {
    this.store.dispatch(loadCountries());
    if (this.employeeId) {
      this.store.dispatch(loadEmployee({ id: this.employeeId }));
    }
  }

  private readonly populateForm = effect(() => {
    const employee = this.employee();
    if (!employee) return;
    this.employeeForm.patchValue(employee);
  });

  public ctrl(name: string) {
    return this.employeeForm.get(name);
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    console.log(
      'Form value:',
      this.employeeForm.getRawValue(),
    );
    const formValue = this.employeeForm.getRawValue();
    if(this.isEditMode && this.employeeId) {
      const employee = {...this.employee(), ...formValue, id: this.employeeId};
      this.store.dispatch(updateEmployee({id: this.employeeId, employee}));
    } else {
      this.store.dispatch(addEmployee({ employee: formValue }));
    }
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
