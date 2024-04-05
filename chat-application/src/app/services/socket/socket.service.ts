import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { EventService } from '../event/event.service';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  constructor(
    private socket: Socket,
    private event: EventService,
  ) {}

  sendMessage(msg: string) {
    this.socket.emit('message', msg);
  }
  getMessage() {
    return this.socket.fromEvent('message');
  }

  listenToEvent(eventName: string) {
    return this.socket.fromEvent(eventName);
  }

  logout() {
    this.socket.emit('logout');
  }
  login(msg: string) {
    this.socket.emit('login', msg);
  }

  typing(isTyping: boolean, connection_id: string, user_id: string){
    let data ={
      socket_id: connection_id,
      user_id: user_id,
      status: isTyping
    }
    this.socket.emit('typing', data);
  }
}