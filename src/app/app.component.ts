// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// import { OnInit, ViewChild } from '@angular/core';
// import { MatDialog } from '@angular/material/dialog';

// import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
// import {MatSort, MatSortModule} from '@angular/material/sort';
// import {MatTableDataSource, MatTableModule} from '@angular/material/table';
// // import { EmployeeService } from './services/employee.service';
// // import { EmpAddEditComponent } from './emp-add-edit/emp-add-edit.component';
// // import { CoreService } from './core/core.service';


// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.scss'
// })

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MatToolbarModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'employee-management-portal';

  openAddEditEmpForm(){
    alert("Hi")
  }
}
