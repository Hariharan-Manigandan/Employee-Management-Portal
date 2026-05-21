import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent{

  

  private fb = inject(FormBuilder);
  private router = inject(Router);
  isLoginMode = true;

  hidePassword = true;

  userForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  signUpForm = this.fb.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  switchMode() {
    this.isLoginMode = !this.isLoginMode;

    const nameControl = this.userForm.get('name');

    if (!this.isLoginMode) {
      nameControl?.addValidators([Validators.required]);
    } else {
      nameControl?.clearValidators();
    }

    nameControl?.updateValueAndValidity();
  }
addUser:any[]=[];

  onSubmit() {
    if (this.userForm.valid) {
     
      const formValues = this.userForm.value;
      const users = JSON.parse(localStorage.getItem('user') || '[]');
      const isValidUser = users.some((user: any) =>
          user.email === formValues.email &&
          user.password === formValues.password
      );
       localStorage.setItem('authToken', JSON.stringify(isValidUser));
      if(isValidUser){
         this.router.navigate(['/home']);
        this.userForm.reset();
      }else{
        confirm("user not found")
      }
    }
  }


  onSignUpFormSubmit() {
    if (this.signUpForm.valid) {
      console.log(this.signUpForm.value);
      alert('Login Successful');
      const formValues = this.signUpForm.value;
      this.addUser.push(formValues);
      localStorage.setItem('user', JSON.stringify(this.addUser));
      this.signUpForm.reset();
       this.router.navigate(['/home']);
    }
  }

}