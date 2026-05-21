import { Component, Inject, Input, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dialogbox',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './dialogbox.component.html',
  styleUrl: './dialogbox.component.scss'
})
export class DialogboxComponent implements OnInit {
  employeeForm!: FormGroup;
  departments = ['HR', 'IT', 'Finance', 'Admin'];
  statuses = ['Active', 'Inactive'];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<DialogboxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.employeeForm = this.fb.group({
      employeeId: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ],
      department: ['', Validators.required],
      joiningDate: ['', Validators.required],
      status: ['', Validators.required]
    });
  }
  ngOnInit() {
    if (this.data) {
      this.employeeForm.patchValue({
        employeeId: this.data.employeeId,
        name: this.data.name,
        email: this.data.email,
        mobileNumber: this.data.mobileNumber,
        department: this.data.department,
        joiningDate: this.data.joiningDate,
        status: this.data.status
      });
    }
  }

  onSubmit() {

    if (this.employeeForm.valid) {

      const formValue = this.employeeForm.getRawValue();

      const formattedValue = {
        ...formValue,
        joiningDate: formValue.joiningDate
          ? new Date(formValue.joiningDate).toISOString().split('T')[0]
          : null
      };

      this.dialogRef.close(formattedValue);

      console.log(formattedValue);
    }
  }
  onCancel() {
    this.dialogRef.close();
  }
}
