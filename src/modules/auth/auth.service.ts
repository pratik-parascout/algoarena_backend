import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  register() {
    return {
      message: 'Registered Successfully',
    };
  }
  login() {
    return {
      message: 'Login Successful',
    };
  }
}
