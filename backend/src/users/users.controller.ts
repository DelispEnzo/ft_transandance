import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Patch, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { AuthRequest } from '../auth/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly UsersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMyProfile(@Req() req: AuthRequest) {
    const user = await this.UsersService.getMyUser(req.user.sub);
    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }
    return user;
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  updateMyProfile(@Req() req: AuthRequest, @Body() dto: UpdateProfileDto) {
    return this.UsersService.updateProfile(req.user.sub, dto);
  }

  @Get(':id')
  async getProfile(@Param('id', ParseIntPipe) id: number) {
    const user = await this.UsersService.getPublicProfile(id);
    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }
    return user;
  }
}
