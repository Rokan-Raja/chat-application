import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { AuthService } from './auth/auth.service';
import { WebsocketModule } from './websocket/websocket.module'
import { MessageModule } from './message/message/message.module';

@Module({
  imports: [
    UserModule, 
    ConfigModule.forRoot(), 
    MongooseModule.forRoot(process.env.DB_CONNECTION_STRING), 
    AuthModule,
    WebsocketModule,
    MessageModule
  ],
  controllers: [AppController],
  providers: [AppService, AuthService],
})
export class AppModule {}
