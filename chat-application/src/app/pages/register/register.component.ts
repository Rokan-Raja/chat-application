import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApictrlService } from 'src/app/services/apictrl/apictrl.service';
import { DataHolderService } from 'src/app/services/dataHolder/data-holder.service';
import { FormControlService } from 'src/app/services/formCtrl/form-control.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  password:boolean = false;
  confirmPassword: boolean = false;
  registerForm:any;
  errMessage: string = '';
  constructor(
    private formCtrl: FormControlService,
    private apiCtrl: ApictrlService,
    private dataCtrl: DataHolderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.formCtrl.registerForm();
  }

  registerUser() {
    let endpoint = this.dataCtrl.endpoints.register;
    if(this.registerForm.valid){
      let formValue = this.registerForm.value;
      delete formValue.confirmPassword;
      this.apiCtrl.postMethod(endpoint, formValue).subscribe({next: (success:any)=>{
        localStorage.setItem('x-auth-sb', JSON.stringify(success?.token)!);
        this.router.navigate(['home'])
      }, error: (err:any) => {
        if(err?.error?.code == '11000'){
          this.errMessage = 'Already Exist User';
          return false;
        }
        this.errMessage = 'oops! something went wrong please try again';
        console.log(err);
        return true;
      }})
    }
  }
}
