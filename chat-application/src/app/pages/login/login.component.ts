import { Component } from '@angular/core';
import { DataHolderService } from 'src/app/services/dataHolder/data-holder.service';
import { ApictrlService } from 'src/app/services/apictrl/apictrl.service';
import { SocketService } from 'src/app/services/socket/socket.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(
    private apiCtrl: ApictrlService,
    private dataHolder: DataHolderService,
    private socketCtrl: SocketService
  ) {}

  Login() {
    let endpoint = this.dataHolder.endpoints.login;
    let data = {
      phone: "7550346317",
      password: "Rokan@12"
    }
    this.apiCtrl.postMethod(endpoint, data).subscribe((success:any)=>{
      localStorage.setItem('x-auth-sb',JSON.stringify(success?.access_token)!);
      this.getUserData();
    },(err)=>{
      console.log(err);
    }) 
  }
  getUserData() {
    let endpoint = this.dataHolder.endpoints.user;
    this.apiCtrl.getMethod(endpoint).subscribe((success:any)=>{
      console.log(success);
      this.socketCtrl.sendMessage(success._id);
    },(err)=>{
      console.log(err);
    }) 
  }
}
