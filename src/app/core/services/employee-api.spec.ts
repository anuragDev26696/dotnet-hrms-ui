import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { EmployeeApiService } from './employee-api';
import { Employee } from '../models/employee.model';
import { provideHttpClient } from '@angular/common/http';
import { API_URL } from '../constants/api.constants';

describe('EmployeeApiService', () => {
  let service: EmployeeApiService;
  let httpTesting: HttpTestingController;

  const employee: Employee = {
    id: '431',
    name: 'virat',
    avatar: '',
    emailId: 'virat@gmail.com',
    email: 'virat@gmail.com',
    mobile: '1234567890',
    country: 'Uzbekistan',
    countryId: '15',
    state: 'India',
    district: 'Pune',
    createdAt: '2026-03-05T00:10:19.153Z',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        EmployeeApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(EmployeeApiService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all employees', () => {
    service.getEmployees().subscribe((employees) => {
      expect(employees).toEqual([employee]);
    });

    const request = httpTesting.expectOne(API_URL.employee);

    expect(request.request.method).toBe('GET');

    request.flush([employee]);
  });

  it('should get an employee by id', () => {
    service.getEmployeeById('431').subscribe((result) => {
      expect(result).toEqual(employee);
    });

    const request = httpTesting.expectOne(`${API_URL.employee}/431`);

    expect(request.request.method).toBe('GET');

    request.flush(employee);
  });

  it('should create an employee', () => {
    const newEmployee = {
      name: 'virat',
      email: 'virat@gmail.com',
      mobile: '1234567890',
      country: 'Uzbekistan',
      countryId: '15',
      state: 'India',
      district: 'Pune',
    };

    service.createEmployee(newEmployee).subscribe((result) => {
      expect(result).toEqual(employee);
    });

    const request = httpTesting.expectOne(API_URL.employee);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(newEmployee);

    request.flush(employee);
  });

  it('should update an employee', () => {
    const changes = {
      name: 'Virat Kohli',
    };

    service.updateEmployee('431', changes).subscribe((result) => {
      expect(result).toEqual({
        ...employee,
        name: 'Virat Kohli',
      });
    });

    const request = httpTesting.expectOne(`${API_URL.employee}/431`);

    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(changes);

    request.flush({
      ...employee,
      name: 'Virat Kohli',
    });
  });

  it('should delete an employee', () => {
    service.deleteEmployee('431').subscribe((result) => {
      expect(result).toBeNull();
    });

    const request = httpTesting.expectOne(`${API_URL.employee}/431`);

    expect(request.request.method).toBe('DELETE');

    request.flush(null);
  });
});
