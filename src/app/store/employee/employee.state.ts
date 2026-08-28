import { Employee } from "../../core/models/employee.model";
import { EntityState } from "@ngrx/entity";

export interface EmployeeState extends EntityState<Employee> {
  loading: boolean;
  error: string | null;
  searchLoading: boolean;
  searchError: string | null;
  searchedEmployeeId: string | null;
  adding: boolean;
  updating: boolean;
  deleting: boolean;
  formError: string | null;
  deleteError: string | null;
  employeeLoading: boolean;
  employeeError: string | null;
}