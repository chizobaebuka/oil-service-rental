import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationsService } from './notifications.service';
import { NotificationsProcessor } from './notifications.processor';
import { EmailLog } from './email-log.entity';
import { EmailService } from './email.service';
import { ConfigModule } from '@nestjs/config';

@Module({
    imports: [
        BullModule.registerQueue({
            name: 'notifications',
        }),
        TypeOrmModule.forFeature([EmailLog]),
        ConfigModule,
    ],
    providers: [NotificationsService, NotificationsProcessor, EmailService],
    exports: [NotificationsService],
})
export class NotificationsModule { }
