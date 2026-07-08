import { transcodeQueue } from '../../queues/transcodeQueue';

export const uploadsService = {
  async initiate(payload: { title: string }) {
    await transcodeQueue.add('transcode-video', { title: payload.title });
    return { id: 'upload-1', status: 'PROCESSING', title: payload.title };
  }
};
