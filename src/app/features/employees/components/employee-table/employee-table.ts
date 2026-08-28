import { Component, input, output, inject } from '@angular/core';
import { Employee } from '../../../../core/models/employee.model';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { selectDeleting } from '../../../../store/employee/employee.selectors';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-employee-table',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.scss',
})
export class EmployeeTable {
  readonly employees = input.required<Employee[]>();
  readonly loading = input<boolean>(false);
  readonly edit = output<Employee>();
  readonly delete = output<Employee>();
  private readonly store = inject(Store);
  readonly deleting = this.store.selectSignal(selectDeleting);
}
