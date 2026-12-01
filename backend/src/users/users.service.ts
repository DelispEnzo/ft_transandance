import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
@Injectable()
export class UsersService {
	constructor(private readonly prisma: PrismaService) { }

	findByEmailOrUsername(email: string, username: string) {
		return this.prisma.user.findFirst({
			where: { OR: [{ email }, { username }] },
		});
	}

	create(data: { email: string; username: string; passw: string }) {
		return this.prisma.user.create({
			data,
			select: { id: true, email: true, username: true, role: true, createdAt: true },
		});
	}
	findByEmail(email: string) {
		return this.prisma.user.findUnique({
			where: { email },
		});
	}

	getMyUser(id: number) {
		return this.prisma.user.findUnique({
			where: { id }, select:
			{
				id: true,
				email: true,
				username: true,
				role: true,
				createdAt: true,
				avatarPath: true,
				walletAddress: true,
				isOnline: true
			}
		});
	}
	async updateProfile(id: number, data: UpdateProfileDto) {
		if (data.username) {
			const existing = await this.prisma.user.findUnique({
				where: { username: data.username },
			});
			if (existing && existing.id !== id) {
				throw new ConflictException('Ce pseudo est déjà utilisé');
			}
		}

		return this.prisma.user.update({
			where: { id },
			data,
			select: {
				id: true,
				email: true,
				username: true,
				avatarPath: true,
				role: true,
				walletAddress: true,
				isOnline: true,
				createdAt: true,
			},
		});
	}
	getPublicProfile(id: number) {
		return this.prisma.user.findUnique({
			where: { id },
			select: {
				id: true,
				username: true,
				avatarPath: true,
				role: true,
				isOnline: true,
				createdAt: true,
			},
		});
	}

}
