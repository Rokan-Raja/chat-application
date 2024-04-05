import { Component } from '@angular/core';
import { DataHolderService } from 'src/app/services/dataHolder/data-holder.service';
import { ApictrlService } from 'src/app/services/apictrl/apictrl.service';
import { FormControlService } from 'src/app/services/formCtrl/form-control.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm:any;
  errMessage:string = '';
  password: boolean = false;

  constructor(
    private apiCtrl: ApictrlService,
    private dataHolder: DataHolderService,
    private formCtrl: FormControlService,
    private router: Router
  ) {
    this.loginForm = this.formCtrl.loginForm();
    localStorage.clear();
  }

  Login() {
    let endpoint = this.dataHolder.endpoints.login;
    if(this.loginForm.valid){
      let data = this.loginForm.value;
      this.apiCtrl.postMethod(endpoint, data).subscribe({
        next: (success: any) => {
          localStorage.setItem('x-auth-sb', JSON.stringify(success?.access_token)!);
          this.router.navigate(['/home']);
        }, error: (err) => {
          if(err?.error?.statusCode == '404'){
            this.errMessage = 'User Invaild!';
          }
          if(err?.error?.statusCode == '403'){
            this.errMessage = 'Invaild Credentials!';
          }
          console.log(err);
        }
      }) 
    }
  }
}
