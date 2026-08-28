import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Employee } from '../models/employee.model';
import { API_URL } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class EmployeeApiService {
  private readonly http = inject(HttpClient);

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(API_URL.employee);
  }

  getEmployeeById(id: string): Observable<Employee> {
    return this.http.get<Employee>(`${API_URL.employee}/${id}`);
  }

  createEmployee(employee: Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(API_URL.employee, employee);
  }

  updateEmployee(
    id: string,
    employee: Partial<Employee>,
  ): Observable<Employee> {
    return this.http.put<Employee>(
      `${API_URL.employee}/${id}`,
      employee,
    );
  }

  deleteEmployee(id: string): Observable<void> {
    return this.http.delete<void>(`${API_URL.employee}/${id}`);
  }
}