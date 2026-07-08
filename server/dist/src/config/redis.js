import Redis from 'ioredis';
export const redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
    enableOfflineQueue: true,
    maxRetriesPerRequest: 1,
    lazyConnect: true
});
