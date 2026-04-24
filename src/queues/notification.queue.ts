import { BullModuleOptions } from '@nestjs/bull';

export const notificationQueue: BullModuleOptions = {
  name: 'notification',

  defaultJobOptions: {
    attempts: 5,

    // Prevent jobs from hanging forever
    timeout: 30000, // 30 seconds

    backoff: {
      type: 'exponential',
      delay: 2000,
    },

    // ❌ REMOVED: jitter (not supported by Bull)

    // Cleanup strategy
    removeOnComplete: {
      age: 3600, // keep for 1 hour
      count: 100,
    },

    removeOnFail: {
      age: 24 * 3600, // keep for 24 hours
      count: 200,
    },

    // Optional priority system
    priority: 5,
  },

  // Protect external services (rate limiting)
  limiter: {
    max: 20,
    duration: 1000, // per second
  },

  settings: {
    // Handle stuck jobs
    stalledInterval: 30000,
    maxStalledCount: 1,

    // Internal queue checks
    guardInterval: 5000,
  },
};