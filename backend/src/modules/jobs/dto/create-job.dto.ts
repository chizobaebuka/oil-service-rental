import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateJobDto {
    @ApiProperty({ description: 'The description of the job' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ description: 'The scheduled start date of the job' })
    @IsDateString()
    scheduledStartDate: string;

    @ApiProperty({ description: 'The scheduled end date of the job' })
    @IsDateString()
    scheduledEndDate: string;

    @ApiProperty({ description: 'The client ID associated with the job' })
    @IsUUID()
    clientId: string;

    @ApiProperty({ description: 'The location ID associated with the job' })
    @IsUUID()
    locationId: string;

    @ApiPropertyOptional({ description: 'The supervisor ID associated with the job' })
    @IsUUID()
    @IsOptional()
    supervisorId?: string;
}
