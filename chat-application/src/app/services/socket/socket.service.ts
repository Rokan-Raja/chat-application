import { Injectable } from '@angular/core';
import { io } from 'socket.io-client';
@Injectable({
  providedIn: 'root'
})
export class SocketService {
  constructor() {
    this.connectSocket();
  }
  socket:any;

  connectSocket() {
    this.socket = io('http://localhost:3001');
  }

  sendMessage(id: string) {
    this.socket.emit('message', id);
  }
  getMessage() {
    
  }
}
