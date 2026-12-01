import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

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
}

