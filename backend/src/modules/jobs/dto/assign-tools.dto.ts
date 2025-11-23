import { IsArray, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AssignToolsDto {
    @ApiProperty({ description: 'List of tool IDs to assign to the job', type: [String] })
    @IsArray()
    @IsUUID('4', { each: true })
    toolIds: string[];
}
