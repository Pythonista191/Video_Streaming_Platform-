import { Worker } from 'bullmq';

new Worker(
  'transcode',
  async (job) => {
    console.log(`Transcoding ${job.id}`);
    return { status: 'completed' };
  },
  { connection: { host: 'localhost', port: 6379 } }
);
