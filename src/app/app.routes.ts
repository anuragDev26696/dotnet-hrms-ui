import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/employees/pages/employee-list-page/employee-list-page').then(m => m.EmployeeListPage),
    },
    {
        path: 'new',
        loadComponent: () => import('./features/employees/pages/employee-form-page/employee-form-page').then(m => m.EmployeeFormPage),
    },
    {
        path: ':id/edit',
        loadComponent: () => import('./features/employees/pages/employee-form-page/employee-form-page').then(m => m.EmployeeFormPage),
    }
];
