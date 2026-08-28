import { Component, inject } from '@angular/core';
import { EmployeeTable } from '../../components/employee-table/employee-table';
import { Store } from '@ngrx/store';
import { selectAllEmployees, selectDeleteError, selectDisplayedEmployees, selectEmployeesError, selectEmployeesLoading, selectSearchError, selectSearchLoading } from '../../../../store/employee/employee.selectors';
import { clearEmployeeSearch, deleteEmployee, loadEmployees, searchEmployee } from '../../../../store/employee/employee.actions';
import { Employee } from '../../../../core/models/employee.model';
import { MatButtonModule } from '@angular/material/button';
import { EmployeeSearch } from '../../components/employee-search/employee-search';
import { Router, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DeleteConfirmDialog } from '../../components/delete-confirm-dialog/delete-confirm-dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-employee-list-page',
  imports: [EmployeeTable, MatButtonModule, EmployeeSearch, RouterLink, MatIconModule],
  templateUrl: './employee-list-page.html',
  styleUrl: './employee-list-page.scss',
})
export class EmployeeListPage {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  readonly employees = this.store.selectSignal(selectAllEmployees);
  readonly loading = this.store.selectSignal(selectEmployeesLoading);
  readonly error = this.store.selectSignal(selectEmployeesError);
  readonly searchLoading = this.store.selectSignal(selectSearchLoading);
  readonly searchError = this.store.selectSignal(selectSearchError);
  readonly displayedEmployees = this.store.selectSignal(selectDisplayedEmployees);
  readonly deleteError = this.store.selectSignal(selectDeleteError);

  constructor() {
    this.fetchEmployees();
  }

  fetchEmployees(): void{
    this.store.dispatch(loadEmployees());
  }

  onEdit(employee: Employee): void {
    this.router.navigate([employee.id,'edit']);
  }

  onDelete(employee: Employee): void {
    this.dialog.open(DeleteConfirmDialog, {width: '100%', maxWidth: '500px'}).afterClosed().subscribe((confirmed) => {
      if (!confirmed) return;
      this.store.dispatch(deleteEmployee({id: employee.id}));
    });
  }

  onSearch(id: string): void {
    this.store.dispatch(searchEmployee({ id }));
  }
  onClearSearch(): void {
    this.store.dispatch(clearEmployeeSearch());
  }
}
