import { Test, TestingModule } from '@nestjs/testing';
import { JobsController } from '../../../../src/modules/jobs/jobs.controller';
import { JobsService } from '../../../../src/modules/jobs/jobs.service';
import { CreateJobDto } from '../../../../src/modules/jobs/dto/create-job.dto';
import { AssignToolsDto } from '../../../../src/modules/jobs/dto/assign-tools.dto';
import { PaginationDto } from '../../../../src/common/dto/pagination.dto';
import { JobStatus } from '../../../../src/common/enums/job-status.enum';
import { JwtAuthGuard } from '../../../../src/common/guards/jwt-auth.guard';

describe('JobsController', () => {
    let controller: JobsController;
    let service: jest.Mocked<JobsService>;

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

    const mockRequest = {
        user: {
            userId: 'user-123',
            email: 'test@example.com',
            role: 'admin',
        },
    };

    beforeEach(async () => {
        const mockService = {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            assignTools: jest.fn(),
            generateManifest: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            controllers: [JobsController],
            providers: [
                {
                    provide: JobsService,
                    useValue: mockService,
                },
            ],
        })
            .overrideGuard(JwtAuthGuard)
            .useValue({ canActivate: jest.fn(() => true) })
            .compile();

        controller = module.get<JobsController>(JobsController);
        service = module.get(JobsService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should create a new job with user ID from request', async () => {
            const createJobDto: CreateJobDto = {
                description: 'New Job',
                scheduledStartDate: new Date().toISOString(),
                scheduledEndDate: new Date().toISOString(),
                clientId: 'client-123',
                locationId: 'location-123',
                supervisorId: 'supervisor-123',
            };

            service.create.mockResolvedValue(mockJob as any);

            const result = await controller.create(createJobDto, mockRequest);

            expect(result).toEqual(mockJob);
            expect(service.create).toHaveBeenCalledWith(createJobDto, mockRequest.user.userId);
        });
    });

    describe('findAll', () => {
        it('should return paginated jobs', async () => {
            const paginationDto: PaginationDto = { page: 1, limit: 10 };
            const paginatedResult = {
                data: [mockJob],
                total: 1,
                page: 1,
                limit: 10,
            };

            service.findAll.mockResolvedValue(paginatedResult as any);

            const result = await controller.findAll(paginationDto);

            expect(result).toEqual(paginatedResult);
            expect(service.findAll).toHaveBeenCalledWith(paginationDto);
        });

        it('should handle pagination parameters', async () => {
            const paginationDto: PaginationDto = { page: 2, limit: 20 };

            service.findAll.mockResolvedValue({ data: [], total: 0, page: 2, limit: 20 });

            await controller.findAll(paginationDto);

            expect(service.findAll).toHaveBeenCalledWith(paginationDto);
        });
    });

    describe('findOne', () => {
        it('should return a job by id', async () => {
            service.findOne.mockResolvedValue(mockJob as any);

            const result = await controller.findOne('job-123');

            expect(result).toEqual(mockJob);
            expect(service.findOne).toHaveBeenCalledWith('job-123');
        });

        it('should return null if job not found', async () => {
            service.findOne.mockResolvedValue(null);

            const result = await controller.findOne('non-existent');

            expect(result).toBeNull();
        });
    });

    describe('assignTools', () => {
        it('should assign tools to a job', async () => {
            const assignToolsDto: AssignToolsDto = {
                toolIds: ['tool-1', 'tool-2'],
            };

            const mockAssignments = [
                { id: 'assignment-1', jobId: 'job-123', toolId: 'tool-1' },
                { id: 'assignment-2', jobId: 'job-123', toolId: 'tool-2' },
            ];

            service.assignTools.mockResolvedValue(mockAssignments as any);

            const result = await controller.assignTools('job-123', assignToolsDto);

            expect(result).toEqual(mockAssignments);
            expect(service.assignTools).toHaveBeenCalledWith('job-123', assignToolsDto);
        });
    });

    describe('generateManifest', () => {
        it('should generate a manifest for a job', async () => {
            const mockManifest = {
                id: 'manifest-123',
                jobId: 'job-123',
                qrCodeValue: 'MANI-J-2025-1234-1234567890',
                qrCodeUrl: 'data:image/png;base64,mockqrcode',
            };

            service.generateManifest.mockResolvedValue(mockManifest as any);

            const result = await controller.generateManifest('job-123');

            expect(result).toEqual(mockManifest);
            expect(service.generateManifest).toHaveBeenCalledWith('job-123');
        });
    });
});
