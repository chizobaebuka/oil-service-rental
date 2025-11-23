import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Job } from './job.entity';
import { CreateJobDto } from './dto/create-job.dto';
import { JobToolAssignment, AssignmentStatus } from './job-tool-assignment.entity';
import { JobManifest } from './job-manifest.entity';
import { AssignToolsDto } from './dto/assign-tools.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';
import { generateQRCodeDataUrl } from '../../common/utils/qrcode.util';

@Injectable()
export class JobsService {
    constructor(
        @InjectRepository(Job)
        private jobsRepository: Repository<Job>,
        @InjectRepository(JobToolAssignment)
        private assignmentsRepository: Repository<JobToolAssignment>,
        @InjectRepository(JobManifest)
        private manifestsRepository: Repository<JobManifest>,
        private configService: ConfigService,
    ) { }

    async create(createJobDto: CreateJobDto, userId: string): Promise<Job> {
        const job = this.jobsRepository.create({
            ...createJobDto,
            createdById: userId,
            jobCode: `J-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`, // Simple job code generation
        });
        return this.jobsRepository.save(job);
    }

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResult<Job>> {
        const { page = 1, limit = 10 } = paginationDto;

        const [data, total] = await this.jobsRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            relations: ['client', 'location', 'supervisor', 'createdBy'],
            order: {
                createdAt: 'DESC',
            },
        });

        return {
            data,
            total,
            page,
            limit,
        };
    }

    findOne(id: string): Promise<Job | null> {
        return this.jobsRepository.findOne({
            where: { id },
            relations: ['client', 'location', 'supervisor', 'toolAssignments', 'toolAssignments.tool']
        });
    }

    async assignTools(jobId: string, assignToolsDto: AssignToolsDto): Promise<JobToolAssignment[]> {
        const job = await this.findOne(jobId);
        if (!job) throw new NotFoundException('Job not found');

        const assignments = assignToolsDto.toolIds.map(toolId => {
            return this.assignmentsRepository.create({
                jobId,
                toolId,
                plannedOutDate: job.scheduledStartDate,
                plannedReturnDate: job.scheduledEndDate,
                status: AssignmentStatus.PLANNED,
            });
        });

        return this.assignmentsRepository.save(assignments);
    }

    async generateManifest(jobId: string): Promise<JobManifest> {
        const job = await this.findOne(jobId);
        if (!job) throw new NotFoundException('Job not found');

        const qrCodeValue = `MANI-${job.jobCode}-${Date.now()}`;
        const appUrl = this.configService.get<string>('APP_URL', 'http://localhost:3000');
        const qrUrl = `${appUrl}/api/manifest/${qrCodeValue}`;
        const qrCodeDataUrl = await generateQRCodeDataUrl(qrUrl, {
            errorCorrectionLevel: 'M',
            width: 300,
        });

        const manifest = this.manifestsRepository.create({
            jobId,
            qrCodeValue,
            qrCodeUrl: qrCodeDataUrl,
        });

        return this.manifestsRepository.save(manifest);
    }
}
