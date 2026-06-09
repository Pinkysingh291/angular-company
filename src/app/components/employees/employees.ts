import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from '../../services/data';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employees.html',
  styleUrls: ['./employees.css']
})
export class EmployeesComponent {
  employees: string[] = [];

  constructor(private data: Data) {
    this.employees = this.data.getEmployees();
  }
}
