import { Component, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-employee-search',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './employee-search.html',
  styleUrl: './employee-search.scss',
})
export class EmployeeSearch {
  readonly search = output<string>();
  readonly clear = output<void>();

  onSearch(value: string): void {
    const id = value.trim();
    if (!id) return;
    this.search.emit(id);
  }

  onClear(): void {
    this.clear.emit();
  }
}
