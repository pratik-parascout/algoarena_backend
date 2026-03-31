import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getProfile() {
    return {
      success: true,
      data: {
        id: 1,
        name: 'username',
        email: 'mail@demo.com',
      },
    };
  }
}
