import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { NotFoundException } from '@nestjs/common';
import { JobsService } from '../../../../src/modules/jobs/jobs.service';
import { Job } from '../../../../src/modules/jobs/job.entity';
import { JobToolAssignment, AssignmentStatus } from '../../../../src/modules/jobs/job-tool-assignment.entity';
import { JobManifest } from '../../../../src/modules/jobs/job-manifest.entity';
import { CreateJobDto } from '../../../../src/modules/jobs/dto/create-job.dto';
import { AssignToolsDto } from '../../../../src/modules/jobs/dto/assign-tools.dto';
import { PaginationDto } from '../../../../src/common/dto/pagination.dto';
import { JobStatus } from '../../../../src/common/enums/job-status.enum';
import * as qrcodeUtil from '../../../../src/common/utils/qrcode.util';

describe('JobsService', () => {
    let service: JobsService;
    let jobsRepository: jest.Mocked<Repository<Job>>;
    let assignmentsRepository: jest.Mocked<Repository<JobToolAssignment>>;
    let manifestsRepository: jest.Mocked<Repository<JobManifest>>;
    let configService: jest.Mocked<ConfigService>;

    const mockJob = {
        id: 'job-123',
        jobCode: 'J-2025-1234',
        description: 'Test Job',
        status: JobStatus.PLANNED,
        scheduledStartDate: new Date(),
        scheduledEndDate: new Date(),
        clientId: 'client-123',
        locationId: 'location-123',
        createdById: 'user-123',
        supervisorId: 'supervisor-123',
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    beforeEach(async () => {
        const mockJobsRepository = {
            create: jest.fn(),
            save: jest.fn(),
            findAndCount: jest.fn(),
            findOne: jest.fn(),
        };

        const mockAssignmentsRepository = {
            create: jest.fn(),
            save: jest.fn(),
        };

        const mockManifestsRepository = {
            create: jest.fn(),
            save: jest.fn(),
        };

        const mockConfigService = {
            get: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                JobsService,
                {
                    provide: getRepositoryToken(Job),
                    useValue: mockJobsRepository,
                },
                {
                    provide: getRepositoryToken(JobToolAssignment),
                    useValue: mockAssignmentsRepository,
                },
                {
                    provide: getRepositoryToken(JobManifest),
                    useValue: mockManifestsRepository,
                },
                {
                    provide: ConfigService,
                    useValue: mockConfigService,
                },
            ],
        }).compile();

        service = module.get<JobsService>(JobsService);
        jobsRepository = module.get(getRepositoryToken(Job));
        assignmentsRepository = module.get(getRepositoryToken(JobToolAssignment));
        manifestsRepository = module.get(getRepositoryToken(JobManifest));
        configService = module.get(ConfigService);

        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a job with generated job code', async () => {
            const createJobDto: CreateJobDto = {
                description: 'New Job',
                scheduledStartDate: new Date().toISOString(),
                scheduledEndDate: new Date().toISOString(),
                clientId: 'client-123',
                locationId: 'location-123',
                supervisorId: 'supervisor-123',
            };

            const userId = 'user-123';

            jobsRepository.create.mockReturnValue(mockJob as any);
            jobsRepository.save.mockResolvedValue(mockJob as any);

            const result = await service.create(createJobDto, userId);

            expect(jobsRepository.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    ...createJobDto,
                    createdById: userId,
                    jobCode: expect.stringMatching(/^J-\d{4}-\d+$/),
                })
            );
            expect(jobsRepository.save).toHaveBeenCalled();
            expect(result).toEqual(mockJob);
        });
    });

    describe('findAll', () => {
        it('should return paginated jobs with relations', async () => {
            const paginationDto: PaginationDto = { page: 1, limit: 10 };
            const jobs = [mockJob];

            jobsRepository.findAndCount.mockResolvedValue([jobs as any, 1]);

            const result = await service.findAll(paginationDto);

            expect(result).toEqual({
                data: jobs,
                total: 1,
                page: 1,
                limit: 10,
            });
            expect(jobsRepository.findAndCount).toHaveBeenCalledWith({
                skip: 0,
                take: 10,
                relations: ['client', 'location', 'supervisor', 'createdBy'],
                order: {
                    createdAt: 'DESC',
                },
            });
        });

        it('should handle pagination correctly', async () => {
            const paginationDto: PaginationDto = { page: 3, limit: 20 };

            jobsRepository.findAndCount.mockResolvedValue([[], 0]);

            await service.findAll(paginationDto);

            expect(jobsRepository.findAndCount).toHaveBeenCalledWith(
                expect.objectContaining({
                    skip: 40, // (3-1) * 20
                    take: 20,
                })
            );
        });

        it('should order by createdAt DESC', async () => {
            const paginationDto: PaginationDto = { page: 1, limit: 10 };

            jobsRepository.findAndCount.mockResolvedValue([[], 0]);

            await service.findAll(paginationDto);

            expect(jobsRepository.findAndCount).toHaveBeenCalledWith(
                expect.objectContaining({
                    order: {
                        createdAt: 'DESC',
                    },
                })
            );
        });
    });

    describe('findOne', () => {
        it('should return a job with all relations', async () => {
            jobsRepository.findOne.mockResolvedValue(mockJob as any);

            const result = await service.findOne('job-123');

            expect(result).toEqual(mockJob);
            expect(jobsRepository.findOne).toHaveBeenCalledWith({
                where: { id: 'job-123' },
                relations: ['client', 'location', 'supervisor', 'toolAssignments', 'toolAssignments.tool'],
            });
        });

        it('should return null if job not found', async () => {
            jobsRepository.findOne.mockResolvedValue(null);

            const result = await service.findOne('non-existent');

            expect(result).toBeNull();
        });
    });

    describe('assignTools', () => {
        it('should create tool assignments for a job', async () => {
            const assignToolsDto: AssignToolsDto = {
                toolIds: ['tool-1', 'tool-2', 'tool-3'],
            };

            const mockAssignments = assignToolsDto.toolIds.map((toolId) => ({
                id: `assignment-${toolId}`,
                jobId: 'job-123',
                toolId,
                plannedOutDate: mockJob.scheduledStartDate,
                plannedReturnDate: mockJob.scheduledEndDate,
                status: AssignmentStatus.PLANNED,
            }));

            jobsRepository.findOne.mockResolvedValue(mockJob as any);
            assignmentsRepository.create.mockImplementation((data) => data as any);
            assignmentsRepository.save.mockResolvedValue(mockAssignments as any);

            const result = await service.assignTools('job-123', assignToolsDto);

            expect(jobsRepository.findOne).toHaveBeenCalledWith({
                where: { id: 'job-123' },
                relations: ['client', 'location', 'supervisor', 'toolAssignments', 'toolAssignments.tool'],
            });
            expect(assignmentsRepository.create).toHaveBeenCalledTimes(3);
            expect(assignmentsRepository.save).toHaveBeenCalled();
            expect(result).toEqual(mockAssignments);
        });

        it('should throw NotFoundException if job not found', async () => {
            jobsRepository.findOne.mockResolvedValue(null);

            await expect(
                service.assignTools('non-existent', { toolIds: ['tool-1'] })
            ).rejects.toThrow(NotFoundException);
        });
    });

    describe('generateManifest', () => {
        it('should create manifest with QR code using APP_URL from config', async () => {
            const appUrl = 'https://example.com';
            const qrCodeDataUrl = 'data:image/png;base64,mockqrcode';

            jobsRepository.findOne.mockResolvedValue(mockJob as any);
            configService.get.mockReturnValue(appUrl);
            jest.spyOn(qrcodeUtil, 'generateQRCodeDataUrl').mockResolvedValue(qrCodeDataUrl);

            const mockManifest = {
                id: 'manifest-123',
                jobId: 'job-123',
                qrCodeValue: expect.stringMatching(/^MANI-J-2025-1234-\d+$/),
                qrCodeUrl: qrCodeDataUrl,
            };

            manifestsRepository.create.mockReturnValue(mockManifest as any);
            manifestsRepository.save.mockResolvedValue(mockManifest as any);

            const result = await service.generateManifest('job-123');

            expect(configService.get).toHaveBeenCalledWith('APP_URL', 'http://localhost:3000');
            expect(qrcodeUtil.generateQRCodeDataUrl).toHaveBeenCalledWith(
                expect.stringMatching(new RegExp(`^${appUrl}/api/manifest/MANI-`)),
                {
                    errorCorrectionLevel: 'M',
                    width: 300,
                }
            );
            expect(manifestsRepository.save).toHaveBeenCalled();
            expect(result).toEqual(mockManifest);
        });

        it('should use default APP_URL if not configured', async () => {
            jobsRepository.findOne.mockResolvedValue(mockJob as any);
            configService.get.mockReturnValue('http://localhost:3000');
            jest.spyOn(qrcodeUtil, 'generateQRCodeDataUrl').mockResolvedValue('qr-code');

            manifestsRepository.create.mockReturnValue({} as any);
            manifestsRepository.save.mockResolvedValue({} as any);

            await service.generateManifest('job-123');

            expect(configService.get).toHaveBeenCalledWith('APP_URL', 'http://localhost:3000');
        });

        it('should throw NotFoundException if job not found', async () => {
            jobsRepository.findOne.mockResolvedValue(null);

            await expect(service.generateManifest('non-existent')).rejects.toThrow(NotFoundException);
        });
    });
});
