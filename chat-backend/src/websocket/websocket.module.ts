import { Module } from '@nestjs/common';
import { WebsocketGateway } from './websocket.gateway';
import { UserModule } from 'src/user/user.module';
@Module({
    imports: [UserModule],
    providers: [WebsocketGateway]
})
export class WebsocketModule {}
