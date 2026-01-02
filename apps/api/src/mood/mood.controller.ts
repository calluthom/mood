import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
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

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.moodService.findOne(id);
  }
}
