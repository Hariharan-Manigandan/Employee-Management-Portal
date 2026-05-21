import { Component, inject, OnInit  } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeService } from '../../service/employee.service';
import { EmployeeListComponent } from '../employee-list/employee-list.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    EmployeeListComponent,
    ReactiveFormsModule,
    
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  private empService = inject(EmployeeService);
  private dialog = inject(MatDialog);
  employees: any[] = [];

  columns = [
    'employeeId',
    'name',
    'email',
    'department',
    'status'
  ];

  columnLabels = {
    employeeId: 'Employee ID',
    name: 'Name',
    email: 'Email',
    department: 'Department',
    status: 'Status'
  };

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.empService.getEmployees().subscribe(data => {
      localStorage.setItem('employees', JSON.stringify(data));
      this.employees = localStorage.getItem('employees') ? JSON.parse(localStorage.getItem('employees')!) : [];
    });
  }
   

  onSignOut() {
    localStorage.removeItem('authToken');
    window.location.href = '/login';
  }

}
