import { notificationQueue } from '../../queues/notificationQueue';
export const notificationsController = {
    async list() {
        await notificationQueue.add('notify-user', { message: 'welcome' });
        return [{ id: '1', message: 'welcome' }];
    }
};
