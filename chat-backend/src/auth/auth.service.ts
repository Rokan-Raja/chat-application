import { Injectable, ForbiddenException, NotFoundException, Logger } from '@nestjs/common';
import { UserService } from '../user/user.service'
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async signIn(phone, pass) {
    const payload = { phone: phone };
    let userData = await this.userService.getUser('', phone);
    if(!userData){
      throw new NotFoundException("User Not Found")
    }
    this.checkPasswordMatch(pass, userData.password);
    let access_token = await this.tokenGenerete(payload);
    await this.userService.UpdateToken(access_token, phone);
    return {access_token: access_token}
  }

  async tokenGenerete(payload: {phone: number}): Promise<string> {
    return await this.jwtService.signAsync(payload);
  } 

  extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  passwordEncryption(password) {
    let key = Buffer.from(process.env.CRYPTO_KEY, 'hex');
    let hashing = crypto.createHmac('sha256', key);
    hashing.update(password)
    let hash = hashing.digest('hex');
    return hash;
  }

  checkPasswordMatch(password, hashVal) {
    let key = Buffer.from(process.env.CRYPTO_KEY, 'hex');
    let hashing = crypto.createHmac('sha256', key);
    hashing.update(password)
    let hash = hashing.digest('hex');
    if(hash !== hashVal){
      throw new ForbiddenException
    }
    return true;
  }

  async createSecretKey() {
    let Secrect_Data = this.randomString(20);
    let key = Buffer.from(process.env.CRYPTO_KEY, 'hex');
    let iv = Buffer.from(process.env.CRYPTO_IV, 'hex');
    let method = process.env.ENCRYPT_METHOD;
    const cipher = crypto.createCipheriv(method, key, iv);
    let encrypted:any = cipher.update(Secrect_Data, 'utf-8', 'hex');
    encrypted += cipher.final('hex');
    this.decryptSecretKey(encrypted);
    return encrypted;
  }

  async decryptSecretKey(Secrect_Data) {
    let key = Buffer.from(process.env.CRYPTO_KEY, 'hex');
    let iv = Buffer.from(process.env.CRYPTO_IV, 'hex');
    let method = process.env.ENCRYPT_METHOD;
    const decipher = crypto.createDecipheriv(method, key, iv);
    let decrypted = decipher.update(Secrect_Data, 'hex', 'utf-8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }

  randomString(length) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
      counter += 1;
    }
    return result;
  }
}