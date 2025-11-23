import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsUUID } from 'class-validator';
import { InventoryTransactionType } from '../../../common/enums/inventory-transaction-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTransactionDto {
    @ApiProperty({ description: 'The tool ID associated with the transaction' })
    @IsUUID()
    toolId: string;

    @ApiProperty({ description: 'The job ID associated with the transaction' })
    @IsUUID()
    jobId: string;

    @ApiProperty({ enum: InventoryTransactionType, description: 'The type of the transaction' })
    @IsEnum(InventoryTransactionType)
    type: InventoryTransactionType;

    @ApiPropertyOptional({ description: 'The quantity of the transaction' })
    @IsNumber()
    @IsOptional()
    quantity?: number;
}
