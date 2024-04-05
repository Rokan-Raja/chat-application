import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SocketService } from 'src/app/services/socket/socket.service';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.css']
})
export class AppHeaderComponent {
  constructor(
    private socketCtrl: SocketService,
    private router: Router,
  ){}
  logout(){
    this.socketCtrl.logout();
    this.router.navigate(['login']);
  }
}
