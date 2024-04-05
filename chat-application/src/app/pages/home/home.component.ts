import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApictrlService } from 'src/app/services/apictrl/apictrl.service';
import { DataHolderService } from 'src/app/services/dataHolder/data-holder.service';
import { EventService } from 'src/app/services/event/event.service';
import { SocketService } from 'src/app/services/socket/socket.service';
import { Select2Data } from 'ng-select2-component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  isTyping:boolean = false;

  data: Select2Data = [];
  message:string = '';

  constructor(
    private apiCtrl: ApictrlService,
    private dataHolder: DataHolderService,
    private socketCtrl: SocketService,
    private events: EventService,
    private router: Router
  ) {
    this.checkUser();
    this.eventHandler();
  }

  checkUser() {
    let endpoint = this.dataHolder.endpoints.user;
    this.apiCtrl.getMethod(endpoint).subscribe({
      next: (success: any) => {
        this.socketCtrl.login(success._id);
      }, error: (err) => {
        this.router.navigate(['login'])
        console.log(err);
      }
    })
  }

  eventHandler() {
    this.socketCtrl.listenToEvent('socket_id').subscribe((socket_id:any)=>{
      localStorage.setItem('socket_id', socket_id);
    })
  }

  getUser(search:any) {
    let endpoint = this.dataHolder.endpoints.filterUser;
    if(search){
      endpoint = this.dataHolder.endpoints.filterUser+`?phone=${search}`
    }
    this.apiCtrl.getMethod(endpoint).subscribe({next: (success:any)=>{
      console.log(success);
      this.data = success;
    }, error: (err)=>{
      console.log(err);
    }})
  }

  search(e:any) {
    this.getUser(e?.search);
  }

  chat(e:any) {
    this.router.navigateByUrl('message/'+ JSON.stringify(e?.options));
  }
}
