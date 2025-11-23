import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { LocationType } from '../../../common/enums/location-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLocationDto {
    @ApiProperty({ description: 'The name of the location' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ enum: LocationType, description: 'The type of the location' })
    @IsEnum(LocationType)
    type: LocationType;

    @ApiPropertyOptional({ description: 'The latitude of the location' })
    @IsNumber()
    @IsOptional()
    latitude?: number;

    @ApiPropertyOptional({ description: 'The longitude of the location' })
    @IsNumber()
    @IsOptional()
    longitude?: number;

    @ApiPropertyOptional({ description: 'The client ID associated with the location' })
    @IsUUID()
    @IsOptional()
    clientId?: string;
}
