import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Data {
  private employees = [
    'Niki Singh',
    'Sourav Singh',
    'Pinky Singh',
    'Deepak Sahoo',
    'Hemant Singh',
    'Rohit Kumar',
    'Anjali Sharma',
    'Vikram Patel',
    'Sneha Reddy',
    'Arjun Mehta',
    'Kavya Nair',
    'Rahul Verma',
    'Priya Das',
    'Sanjay Gupta',
    'Amitabh Joshi',
    'Neha Kapoor'
  ];

  private projects = [
    'Banking Portal',
    'Healthcare App',
    'Retail Management',
    'HR System',
    'Cloud Migration',
    'AI Analytics'
  ];

  getEmployees() {
    return this.employees;
  }

  getProjects() {
    return this.projects;
  }

  getDashboardStats() {
    return {
      totalEmployees: this.employees.length,
      totalProjects: this.projects.length,
      activeClients: 18
    };
  }
}

