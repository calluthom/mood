import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MoodType } from '@repo/database';
import { MoodGateway } from './mood.gateway';

@Injectable()
export class MoodService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly moodGateway: MoodGateway,
  ) {}

  async create(type: MoodType) {
    const mood = await this.prisma.mood.create({
      data: { type },
    });
    this.moodGateway.broadcastMoodCreated(mood);
    return mood;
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
