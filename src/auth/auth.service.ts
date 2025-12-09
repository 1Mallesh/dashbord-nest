import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private users: UsersService) {}

  async register(data: any) {
    return this.users.createUser(data);
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user) throw new UnauthorizedException('User not found');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Invalid password');

    return { message: 'Login successful' };
  }

  async forgotPassword(email: string) {
    const user = await this.users.findByEmail(email);
    if (!user) {
      return { message: 'User not found' };
    }

    // Generate a random token (demo, in real apps use JWT or email link)
    const resetToken = Math.random().toString(36).slice(2);

    // Save the resetToken to the user in DB (optional)
    // await this.users.updateResetToken(user.id, resetToken);

    return {
      message: 'Password reset token generated',
      resetToken,
    };
  }
}
