import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const AVATAR_PAR_DEFAUT = '/api/public/default-avatar.svg';

function avecAvatarParDefaut<T extends { avatarPath: string | null }>(user: T | null): T | null {
  if (!user) {
    return user;
  }
  return { ...user, avatarPath: user.avatarPath ?? AVATAR_PAR_DEFAUT };
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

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

  async getMyUser(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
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
    return avecAvatarParDefaut(user);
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

    const user = await this.prisma.user.update({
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
    return avecAvatarParDefaut(user);
  }

  async getPublicProfile(id: number) {
    const user = await this.prisma.user.findUnique({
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
    return avecAvatarParDefaut(user);
  }

  async updateAvatar(id: number, file: Express.Multer.File) {
    const dossier = join(process.cwd(), 'uploads', 'avatars');
    await mkdir(dossier, { recursive: true });

    const extension = EXTENSIONS[file.mimetype];
    const nom = `${randomUUID()}.${extension}`;

    await writeFile(join(dossier, nom), file.buffer);

    const ancien = await this.prisma.user.findUnique({
      where: { id },
      select: { avatarPath: true },
    });

    const profil = await this.prisma.user.update({
      where: { id },
      data: { avatarPath: `/api/uploads/avatars/${nom}` },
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

    if (ancien?.avatarPath) {
      try {
        await unlink(join(dossier, basename(ancien.avatarPath)));
      } catch {
        // le fichier avait déjà disparu : pas grave
      }
    }

    return profil;
  }

  async removeAvatar(id: number) {
    const dossier = join(process.cwd(), 'uploads', 'avatars');

    const ancien = await this.prisma.user.findUnique({
      where: { id },
      select: { avatarPath: true },
    });

    const profil = await this.prisma.user.update({
      where: { id },
      data: { avatarPath: null },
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

    if (ancien?.avatarPath) {
      try {
        await unlink(join(dossier, basename(ancien.avatarPath)));
      } catch {
        // le fichier avait déjà disparu : pas grave
      }
    }

    return avecAvatarParDefaut(profil);
  }
}
