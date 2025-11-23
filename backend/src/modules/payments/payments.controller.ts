import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { Payment } from './payment.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new payment' })
    @ApiResponse({ status: 201, description: 'The payment has been successfully created.', type: Payment })
    create(@Body() createPaymentDto: CreatePaymentDto): Promise<Payment> {
        return this.paymentsService.create(createPaymentDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all payments' })
    @ApiResponse({ status: 200, description: 'Return all payments (paginated).' })
    findAll(@Query() paginationDto: PaginationDto): Promise<PaginatedResult<Payment>> {
        return this.paymentsService.findAll(paginationDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a payment by id' })
    @ApiResponse({ status: 200, description: 'Return the payment.', type: Payment })
    @ApiResponse({ status: 404, description: 'Payment not found.' })
    findOne(@Param('id') id: string): Promise<Payment | null> {
        return this.paymentsService.findOne(id);
    }

    @Get('job/:jobId')
    @ApiOperation({ summary: 'Get payments by job id' })
    @ApiResponse({ status: 200, description: 'Return all payments for the job.', type: [Payment] })
    findByJob(@Param('jobId') jobId: string): Promise<Payment[]> {
        return this.paymentsService.findByJob(jobId);
    }
}
