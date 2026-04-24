import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';

import { Task } from './entities/task.entity';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]),

    BullModule.registerQueue({
      name: 'notification',
    }),
  ],
  providers: [TaskService],
  controllers: [TaskController],
})
export class TaskModule {}