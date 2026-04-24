import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';

import { NotificationProcessor } from './notification.processor';
import { notificationQueue } from 'src/queues/notification.queue';
import { CommonModule } from 'src/common/services/service.module';
@Module({
  imports: [
    BullModule.registerQueue(notificationQueue),

    CommonModule, // 👈 REQUIRED for EmailService injection
  ],
  providers: [NotificationProcessor],
})
export class NotificationModule {}