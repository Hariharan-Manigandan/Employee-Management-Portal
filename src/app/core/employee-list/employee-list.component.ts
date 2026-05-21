import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { MatTable, MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { DialogboxComponent } from '../dialogbox/dialogbox.component';
import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatTableModule,
    MatTable,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss'
})
export class EmployeeListComponent implements OnChanges, AfterViewInit {


  @Input() data: any[] = [];
  @Input() columns: string[] = [];
  @Input() columnLabels: Record<string, string> = {};
  @ViewChild(MatTable) table!: MatTable<any>;
  @Output() delete = new EventEmitter<any>();
  @Output() edit = new EventEmitter<any>();

  displayedColumns: string[] = [];

  dataSource = new MatTableDataSource<any>();

  filters: any = {};
  private dialog = inject(MatDialog);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnChanges(changes: SimpleChanges): void {

    this.displayedColumns = [...this.columns, 'actions'];

    this.dataSource.data = this.data;

    this.dataSource.filterPredicate = (data: any, filter: string) => {

      const searchTerms = JSON.parse(filter);

      return this.columns.every(column => {

        const value = data[column]
          ?.toString()
          .toLowerCase() || '';

        const searchText = searchTerms[column]
          ?.toLowerCase() || '';

        return value.includes(searchText);
      });
    };
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter() {
    this.dataSource.filter = JSON.stringify(this.filters);
  }

  onDelete(row: any) {
    var confirmDelete = confirm('Are you sure you want to delete this employee?');
    if (confirmDelete) {
      this.delete.emit(row);
      console.log('Delete employee:', row.employeeId);
      this.dataSource.data = this.dataSource.data.filter(
        employee => employee.employeeId !== row.employeeId
      );
      localStorage.setItem('employees', JSON.stringify(this.dataSource.data));
    }

  }

  onEdit(row: any) {
    this.edit.emit(row);
    const dialogRef = this.dialog.open(DialogboxComponent, {
      width: '600px',
      data: row
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
      this.dataSource.data = this.dataSource.data.map(employee =>
        employee.employeeId === result.employeeId
          ? {
            ...employee,
            ...result
          }
          : employee
      );
      localStorage.setItem('employees', JSON.stringify(this.dataSource.data));
      this.table.renderRows();
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(DialogboxComponent, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
      if (this.dataSource.data.some(e => e.employeeId === result.employeeId)) {
        alert('Employee ID already exists');
        return;
      } else {
        this.dataSource.data.push(result);
        this.table.renderRows();

        console.log('Updated data source:', this.dataSource.data);
        localStorage.setItem('employees', JSON.stringify(this.dataSource.data));
      }
    });
  }


}