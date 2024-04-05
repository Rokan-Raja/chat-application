import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { messageDto } from './message.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('message')
export class MessageController {
    constructor(private authCtrl: AuthService){}
    @UseGuards(AuthGuard)
    @Get(':data')
    getMesage(@Request() req, @Param('data') data){

    }

    @UseGuards(AuthGuard)
    @Post()
    addMessage(@Request() req,@Body() data:messageDto){
        
    }
}
