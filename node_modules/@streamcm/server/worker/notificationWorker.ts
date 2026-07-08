import { Worker } from 'bullmq';

new Worker(
  'notifications',
  async (job) => {
    console.log(`Sending notification ${job.id}`);
    return { status: 'sent' };
  },
  { connection: { host: 'localhost', port: 6379 } }
);
