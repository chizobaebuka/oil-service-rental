import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ToolStatus } from '../../../common/enums/tool-status.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateToolDto {
    @ApiProperty({ description: 'The name of the tool' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'The category of the tool' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ description: 'The serial number of the tool' })
    @IsString()
    @IsNotEmpty()
    serialNumber: string;

    @ApiPropertyOptional({ enum: ToolStatus, description: 'The status of the tool' })
    @IsEnum(ToolStatus)
    @IsOptional()
    status?: ToolStatus;

    @ApiPropertyOptional({ description: 'The calibration due date of the tool' })
    @IsDateString()
    @IsOptional()
    calibrationDueDate?: string;

    @ApiPropertyOptional({ description: 'The cost per day of the tool' })
    @IsNumber()
    @IsOptional()
    costPerDay?: number;
}
