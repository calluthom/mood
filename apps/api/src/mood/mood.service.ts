import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MoodType } from '@repo/database';

@Injectable()
export class MoodService {
  constructor(private readonly prisma: PrismaService) {}

  async create(type: MoodType) {
    return this.prisma.mood.create({
      data: { type },
    });
  }

  async findAll() {
    return this.prisma.mood.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.mood.findUnique({
      where: { id },
    });
  }
}
