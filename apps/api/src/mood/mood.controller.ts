import { Controller, Get, Post, Body } from '@nestjs/common';
import { MoodService } from './mood.service';
import { MoodType } from '@repo/database';

@Controller('moods')
export class MoodController {
  constructor(private readonly moodService: MoodService) {}

  @Post()
  create(@Body('type') type: MoodType) {
    return this.moodService.create(type);
  }

  @Get()
  findAll() {
    return this.moodService.findAll();
  }
}
