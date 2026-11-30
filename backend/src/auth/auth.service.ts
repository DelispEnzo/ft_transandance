import { ConflictException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(dto: RegisterDto) {
    const email = dto.email.toLowerCase();

    const existing = await this.usersService.findByEmailOrUsername(email, dto.username);
    if (existing) {
      throw new ConflictException('Cet email ou ce pseudo est déjà utilisé');
    }

    const hash = await argon2.hash(dto.password);

    return this.usersService.create({
      email,
      username: dto.username,
      passw: hash,
    });
  }
}
