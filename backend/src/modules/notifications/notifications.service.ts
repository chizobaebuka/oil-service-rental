import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';

@Injectable()
export class NotificationsService {
    constructor(@InjectQueue('notifications') private notificationsQueue: Queue) { }

    async sendDispatchManifest(jobId: string, email: string) {
        await this.notificationsQueue.add('send_dispatch_manifest', {
            jobId,
            email,
        });
    }

    async sendCloseoutReminder(jobId: string, email: string) {
        await this.notificationsQueue.add('send_closeout_reminder', {
            jobId,
            email,
        });
    }
}
