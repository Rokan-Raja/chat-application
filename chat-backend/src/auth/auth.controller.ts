import { Body, Controller, Post, HttpCode, HttpStatus, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginSchema } from 'src/schemas/validation.schema';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: Record<string, any>) {
    const result = loginSchema.validate(signInDto);
    if (result.error) {
        const errorMessages = result.error.details.map((d) => d.message).join();
        throw new BadRequestException(errorMessages);
    }
    return this.authService.signIn(signInDto.phone, signInDto.password);
  }
}