import { Controller, Get, Post,Body, Request, UseGuards, BadRequestException, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.interface';
import { UserDto } from './user.dto';
import { AuthService } from 'src/auth/auth.service';
import { UserSchema } from 'src/schemas/validation.schema';

@Controller('api/user')
export class UserController {
    constructor(private userCtrl: UserService, private authCtrl: AuthService) {}
    @Get()
    async getUser(@Request() req): Promise<User>{
        let token = this.authCtrl.extractTokenFromHeader(req);
        return await this.userCtrl.getUser(token);
    }

    @Post()
    async createUser(@Body() data: UserDto): Promise<User> {
        let payload = {phone: data.phone};
        let token = await this.authCtrl.tokenGenerete(payload);
        let key = await this.authCtrl.createSecretKey();
        let password_hash = this.authCtrl.passwordEncryption(data.password);
        data.password = password_hash;
        data.token = token;
        data.key = key;
        const result = UserSchema.validate(data);
        if (result.error) {
            const errorMessages = result.error.details.map((d) => d.message).join();
            throw new BadRequestException(errorMessages);
        }
        return await this.userCtrl.addUser(data);
    }
}
