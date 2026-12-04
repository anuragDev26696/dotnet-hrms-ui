import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./core/auth/login/login').then(m => m.Login),
    },
    {
        path: 'employees',
        children: [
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
            },
        ],
        loadComponent: () => import('./features/employees/pages/employee-form-page/employee-form-page').then(m => m.EmployeeFormPage),
    },
];
