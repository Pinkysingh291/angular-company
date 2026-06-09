import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from '../../services/data';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  totalEmployees = 0;
  totalProjects = 0;
  activeClients = 0;

  constructor(private data: Data) {
    const stats = this.data.getDashboardStats();
    this.totalEmployees = stats.totalEmployees;
    this.totalProjects = stats.totalProjects;
    this.activeClients = stats.activeClients;
  }
}
