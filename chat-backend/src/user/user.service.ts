import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './user.interface';
import { UserDto } from './user.dto';
import { Request } from 'express';

@Injectable()
export class UserService {
    constructor(@InjectModel('Users') private UserModel : Model<User>) {}

    async getAllUer(): Promise<User[]> {
        return await this.UserModel.find().exec();
    }

    async addUser(data: UserDto): Promise<any> {
        try {
            const user = new this.UserModel(data);
            return await user.save();
        } catch(err){
            throw new BadRequestException(err)
        }
    }

    async getUser(token?, phone?): Promise<User> {
        if(!token && !phone) {
            throw new UnauthorizedException;
        }
        if(token){
            const data = await this.UserModel.findOne({token: token}).exec();
            return data;
        }
        return await this.UserModel.findOne({phone: phone}).exec();
    }

    async getFilter(search:string): Promise<User[]> {
        let users = [];
        let data = await this.UserModel.find().limit(10).exec();
        if(search) {
            data = await this.UserModel.find({phone: { $regex: `${search}` }}).limit(10).exec();   
        }
        if(data.length){
            data.forEach((value:any)=>{
                let user = {
                    value: value?._id,
                    label: `${value?.name} - ${value?.phone}`,
                    name: value?.name,
                    key: value?.key,
                    socket_id: value?.connection_id,
                    status: value?.status
                }
                users.push(user);
            })
            return users;
        }
        return [];
    }

    async UpdateToken(token, phone): Promise<any> {
       return await this.UserModel.updateOne({phone: phone}, {token: token}).exec();
    }

    extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }

    async upadteUserStatus(socket_id, status, userid?) {
        if(userid){
            return await this.UserModel.updateOne({_id: userid}, {connection_id: socket_id, status: status}).exec();
        }
        const user = await this.UserModel.findOne({connection_id: socket_id}).exec();
        if(user) {
            return await this.UserModel.updateOne({_id: user._id}, {connection_id: "", status: status}).exec();
        }
    }
}
