import { Queue } from 'bullmq';
const getConnection = () => {
    if (!process.env.REDIS_URL) {
        return { host: 'localhost', port: 6379 };
    }
    try {
        const parsed = new URL(process.env.REDIS_URL);
        return {
            host: parsed.hostname || 'localhost',
            port: Number(parsed.port || 6379)
        };
    }
    catch {
        return { host: 'localhost', port: 6379 };
    }
};
const isConnectionError = (error) => {
    if (error instanceof Error) {
        return error.message.includes('ECONNREFUSED') || error.message.includes('connect');
    }
    return false;
};
let queue = null;
const getQueue = () => {
    if (!queue) {
        queue = new Queue('notifications', {
            connection: getConnection()
        });
    }
    return queue;
};
export const notificationQueue = {
    async add(jobName, data) {
        try {
            return await getQueue().add(jobName, data);
        }
        catch (error) {
            if (isConnectionError(error)) {
                return { id: null };
            }
            throw error;
        }
    }
};
