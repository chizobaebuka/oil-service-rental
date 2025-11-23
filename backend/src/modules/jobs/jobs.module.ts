import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JobsService } from './jobs.service';
import { JobsController } from './jobs.controller';
import { Job } from './job.entity';
import { JobToolAssignment } from './job-tool-assignment.entity';
import { JobManifest } from './job-manifest.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Job, JobToolAssignment, JobManifest])],
    providers: [JobsService],
    controllers: [JobsController],
    exports: [JobsService],
})
export class JobsModule { }
