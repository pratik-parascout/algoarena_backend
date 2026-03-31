import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  register(dto: RegisterDto) {
    return {
      success: true,
      data: {
        dto,
        message: 'Registered Successfully',
      },
    };
  }
  login(dto: LoginDto) {
    return {
      success: true,
      data: {
        dto,
        message: 'Login Successful',
      },
    };
  }
}
