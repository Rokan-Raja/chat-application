import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormControlService {
  
  constructor(private formbuilder: FormBuilder) { }
  
  PASSWORD_REGEXP = /^(?=\D*\d)(?=[^a-z]*[a-z])[\w~@#$%^&*+=`|{}:;!.?\"()\[\]-]{8,25}$/;
  PHONE_NUMBER_REGEXP = /\d{10}$/;

  registerForm(): FormGroup {
    return this.formbuilder.group({
      name: ['', [Validators.required, Validators.pattern(/[a-zA-Z]$/)]],
      phone: ['', [Validators.required, Validators.pattern(this.PHONE_NUMBER_REGEXP)]],
      password: ['', [Validators.required, Validators.pattern(this.PASSWORD_REGEXP)]],
      confirmPassword: ['', [Validators.required, Validators.pattern(this.PASSWORD_REGEXP)]]
    })
  }

  loginForm(): FormGroup {
    return this.formbuilder.group({
      phone: ['', [Validators.required, Validators.pattern(this.PHONE_NUMBER_REGEXP)]],
      password: ['', [Validators.required, Validators.pattern(this.PASSWORD_REGEXP)]],
    })
  }

}
