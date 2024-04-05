import { Injectable, Logger } from '@nestjs/common';
import { SubscribeMessage, WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UserService } from 'src/user/user.service';

@WebSocketGateway({ cors: true })
@Injectable()
export class WebsocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  
  @WebSocketServer() server: Server;
  constructor(private userCtrl: UserService) { }

  handleConnection(client: Socket) {
    Logger.log(`Client connected with ID: ${client.id}`);
  }

  async handleDisconnect(client: Socket) {
    const connectionId = client.id;
    console.log(`Client disconnected with ID: ${connectionId}`);
    await this.userCtrl.upadteUserStatus(connectionId, "offline");
    console.log("id:", connectionId);
    this.server.to(connectionId).emit('socket_id', "");
  }

  @SubscribeMessage('login')
  async handlelogin(client: Socket, payload: any) {
    const connectionId = client.id;
    console.log(`Received message from client with ID ${connectionId}:`, payload);
    await this.userCtrl.upadteUserStatus(connectionId, "online", payload);
    this.server.to(connectionId).emit('socket_id', connectionId);
  }

  @SubscribeMessage('logout')
  handlelogout(client: Socket): void {
    this.handleDisconnect(client);
  }

  @SubscribeMessage('typing')
  handleTyping(client: Socket, payload:any): void {
    console.log(payload);
    let data ={
      user_id: payload?.user_id,
      status: payload?.status,
      socket_id: payload?.socket_id
    }
    this.server.to(payload?.socket_id).emit('isTyping', data);
  }

  @SubscribeMessage('text')
  handleText(client: Socket, text: any){
    console.log(text);
  }

}
