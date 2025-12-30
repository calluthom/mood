import { Module } from '@nestjs/common';
import { MoodController } from './mood.controller';
import { MoodService } from './mood.service';
import { MoodGateway } from './mood.gateway';

@Module({
  controllers: [MoodController],
  providers: [MoodService, MoodGateway],
  exports: [MoodService],
})
export class MoodModule {}
