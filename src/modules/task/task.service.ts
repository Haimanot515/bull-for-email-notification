import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectQueue } from '@nestjs/bull';
import { Repository } from 'typeorm';
import type { Queue } from 'bull';

import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TaskService {
  private readonly logger = new Logger(TaskService.name);

  constructor(
    @InjectRepository(Task)
    private readonly taskRepo: Repository<Task>,

    @InjectQueue('notification')
    private readonly notificationQueue: Queue,
  ) {}

  async createTask(dto: CreateTaskDto) {
    try {
      // 1. Create task entity
      const task = this.taskRepo.create(dto);

      // 2. Save to DB
      const savedTask = await this.taskRepo.save(task);

      // 3. Send notification job (NON-BLOCKING)
      this.notificationQueue.add(
        'task-created',
        {
          email: savedTask.email,
          title: savedTask.title,
          taskId: savedTask.id,
        },
        {
          attempts: 5,
          backoff: {
            type: 'exponential',
            delay: 3000,
          },
          removeOnComplete: true,
          removeOnFail: 100,
        },
      );

      return {
        message: 'Task created successfully',
        data: savedTask,
      };
    } catch (error) {
      this.logger.error('Failed to create task', error.stack);

      throw new InternalServerErrorException(
        'Something went wrong while creating task',
      );
    }
  }
}