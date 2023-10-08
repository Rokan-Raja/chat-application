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

  handleDisconnect(client: Socket) {
    const connectionId = client.id;
    console.log(`Client disconnected with ID: ${connectionId}`);
    this.userCtrl.upadteUserStatus(connectionId, "offline");
  }

  @SubscribeMessage('message')
  handleMessage(client: Socket, payload: any): void {
    const connectionId = client.id;
    console.log(`Received message from client with ID ${connectionId}:`, payload);
    this.userCtrl.upadteUserStatus(connectionId, "online", payload);
  }

  @SubscribeMessage('text')
  handleText(client: Socket, text: any){
    console.log(text);
  }

}
