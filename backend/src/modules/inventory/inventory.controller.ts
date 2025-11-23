import { Controller, Get, Post, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { InventoryTransaction } from './inventory-transaction.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('inventory')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('inventory')
export class InventoryController {
    constructor(private readonly inventoryService: InventoryService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new inventory transaction' })
    @ApiResponse({ status: 201, description: 'The transaction has been successfully created.', type: InventoryTransaction })
    create(@Body() createTransactionDto: CreateTransactionDto, @Request() req: any): Promise<InventoryTransaction> {
        return this.inventoryService.create(createTransactionDto, req.user.userId);
    }

    @Get('job/:jobId')
    @ApiOperation({ summary: 'Get inventory transactions by job id' })
    @ApiResponse({ status: 200, description: 'Return all transactions for the job.', type: [InventoryTransaction] })
    findByJob(@Param('jobId') jobId: string): Promise<InventoryTransaction[]> {
        return this.inventoryService.findByJob(jobId);
    }
}
