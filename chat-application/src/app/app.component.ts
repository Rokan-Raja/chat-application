import { Component } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  shouldDisplayMenu: boolean = true;
  constructor(private route: Router) {
    route.events.subscribe({next: (event:any)=>{
      if(event instanceof NavigationStart){
        if(event.url.includes('login') || event.url.includes('register')){
          this.shouldDisplayMenu = false;
          return false;
        }
        this.shouldDisplayMenu = true;
        let token = JSON.parse(localStorage.getItem('x-auth-sb')!);
        if(!token){
          localStorage.clear();
          this.route.navigate(['login'])
        }
      }
      return true;
    }})
  }
}
