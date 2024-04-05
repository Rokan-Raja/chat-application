import { Component } from '@angular/core';
import { ApictrlService } from 'src/app/services/apictrl/apictrl.service';
import { DataHolderService } from 'src/app/services/dataHolder/data-holder.service';
import { ActivatedRoute } from '@angular/router';
import { SocketService } from 'src/app/services/socket/socket.service';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent {
  data:any;
  isTyping:boolean = false;

  constructor(
    private route: ActivatedRoute,
    private Apictrl: ApictrlService,
    private dataCtrl: DataHolderService,
    private socketCtrl: SocketService
  ) {
    this.route.paramMap.subscribe((success:any)=>{
      this.data = JSON.parse(success.params.id);
    })
    this.eventHandler();
  }

  sendMessage(){

  }

  eventHandler() {
    this.socketCtrl.listenToEvent('isTyping').subscribe((data:any)=>{
      let socket_id = localStorage.getItem('socket_id');
      if(socket_id == data?.socket_id){
        this.isTyping = data?.status as boolean;
      }
    })
  }

  typingEnd(){
    if(this.data[0]?.socket_id && this.data[0]?.value){
      console.log('hi')
      this.socketCtrl.typing(false, this.data[0]?.socket_id, this.data[0]?.value);
    }
  }

  typing(){
    if(this.data[0]?.socket_id && this.data[0]?.value){
      console.log('hi')
      this.socketCtrl.typing(true, this.data[0]?.socket_id, this.data[0]?.value);
    } 
  }

}
