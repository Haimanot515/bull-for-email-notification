import {
  Processor,
  Process,
  OnQueueActive,
  OnQueueCompleted,
  OnQueueFailed,
} from '@nestjs/bull';

import type { Job } from 'bull';
import { Logger } from '@nestjs/common';

import { EmailService } from 'src/common/services/email.service';

@Processor('notification')
export class NotificationProcessor {
  private readonly logger = new Logger(NotificationProcessor.name);

  constructor(
    private readonly emailService: EmailService,
  ) {}

  @Process('task-created')
  async handleTaskCreated(
    job: Job<{ email: string; title: string }>,
  ) {
    const { email, title } = job.data;

    this.logger.log(
      `📨 Job ${job.id} started | attempt ${job.attemptsMade + 1}`,
    );

    try {
      // ✅ ONLY email + title (FIXED)
      await this.emailService.sendTaskEmail(email, title);

      return {
        success: true,
        email,
      };
    } catch (error: any) {
      this.logger.error(
        `❌ Job ${job.id} failed | attempt ${job.attemptsMade + 1}`,
        {
          message: error?.message,
          stack: error?.stack,
          data: job.data,
        },
      );

      throw error; // retry enabled
    }
  }

  // 🚀 JOB STARTED
  @OnQueueActive()
  onActive(job: Job) {
    this.logger.log(`🚀 Job ${job.id} is active`);
  }

  // ✅ JOB COMPLETED
  @OnQueueCompleted()
  onCompleted(job: Job, result: any) {
    this.logger.log(
      `✅ Job ${job.id} completed | result: ${JSON.stringify(result)}`,
    );
  }

  // ❌ JOB FAILED
  @OnQueueFailed()
  onFailed(job: Job, err: Error) {
    this.logger.error(`❌ Job ${job.id} permanently failed`, {
      message: err.message,
      stack: err.stack,
      attempts: job?.attemptsMade,
      data: job?.data,
    });
  }
}