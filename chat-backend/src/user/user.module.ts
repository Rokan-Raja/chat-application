import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from 'src/schemas/user.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthService } from 'src/auth/auth.service';

@Module({
  imports: [MongooseModule.forFeature([{name: 'Users', schema: User}])],
  providers: [UserService, AuthService],
  controllers: [UserController],
  exports: [UserService]
})

export class UserModule {}
