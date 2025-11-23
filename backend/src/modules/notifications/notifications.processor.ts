import { Process, Processor } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import type { Job } from 'bull';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailLog } from './email-log.entity';

import { EmailService } from './email.service';

@Processor('notifications')
export class NotificationsProcessor {
    private readonly logger = new Logger(NotificationsProcessor.name);

    constructor(
        @InjectRepository(EmailLog)
        private emailLogsRepository: Repository<EmailLog>,
        private emailService: EmailService,
    ) { }

    @Process('send_dispatch_manifest')
    async handleDispatchManifest(job: Job) {
        this.logger.log(`Sending dispatch manifest for job ${job.data.jobId} to ${job.data.email}`);

        await this.emailService.sendMail(
            job.data.email,
            'Dispatch Manifest',
            `Here is the manifest for job ${job.data.jobId}`
        );

        await this.emailLogsRepository.save({
            jobId: job.data.jobId,
            toEmail: job.data.email,
            type: 'dispatch_manifest',
            status: 'sent',
            metadata: job.data,
        });
    }

    @Process('send_closeout_reminder')
    async handleCloseoutReminder(job: Job) {
        this.logger.log(`Sending closeout reminder for job ${job.data.jobId} to ${job.data.email}`);

        await this.emailService.sendMail(
            job.data.email,
            'Closeout Reminder',
            `Please close out job ${job.data.jobId}`
        );

        await this.emailLogsRepository.save({
            jobId: job.data.jobId,
            toEmail: job.data.email,
            type: 'closeout_reminder',
            status: 'sent',
            metadata: job.data,
        });
    }
}
