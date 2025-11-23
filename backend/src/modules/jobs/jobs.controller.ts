import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { AssignToolsDto } from './dto/assign-tools.dto';
import { Job } from './job.entity';
import { JobManifest } from './job-manifest.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('jobs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService: JobsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new job' })
    @ApiResponse({ status: 201, description: 'The job has been successfully created.', type: Job })
    create(@Body() createJobDto: CreateJobDto, @Request() req): Promise<Job> {
        return this.jobsService.create(createJobDto, req.user.userId);
    }

    @Get()
    @ApiOperation({ summary: 'Get all jobs with pagination' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (default: 1)', example: 1 })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (default: 10)', example: 10 })
    @ApiResponse({
        status: 200,
        description: 'Returns paginated list of jobs with client, location, supervisor, and createdBy relations loaded. Jobs are ordered by creation date (newest first).',
    })
    findAll(@Query() paginationDto: PaginationDto): Promise<PaginatedResult<Job>> {
        return this.jobsService.findAll(paginationDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a job by id' })
    @ApiResponse({ status: 200, description: 'Return the job.', type: Job })
    @ApiResponse({ status: 404, description: 'Job not found.' })
    findOne(@Param('id') id: string): Promise<Job | null> {
        return this.jobsService.findOne(id);
    }

    @Post(':id/tools')
    @ApiOperation({ summary: 'Assign tools to a job' })
    @ApiResponse({ status: 201, description: 'Tools have been successfully assigned to the job.' })
    assignTools(@Param('id') id: string, @Body() assignToolsDto: AssignToolsDto) {
        return this.jobsService.assignTools(id, assignToolsDto);
    }

    @Post(':id/manifest')
    @ApiOperation({ summary: 'Generate a manifest for a job' })
    @ApiResponse({ status: 201, description: 'The manifest has been successfully generated.', type: JobManifest })
    generateManifest(@Param('id') id: string): Promise<JobManifest> {
        return this.jobsService.generateManifest(id);
    }
}
