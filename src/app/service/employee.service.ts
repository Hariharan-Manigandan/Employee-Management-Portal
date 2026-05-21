import { Injectable , inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient)

  private apiUrl = 'assets/employees.json';

  getEmployees(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
