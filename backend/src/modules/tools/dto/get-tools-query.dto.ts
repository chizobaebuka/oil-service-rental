import { IsOptional, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { BaseQueryDto } from '../../../common/dto/base-query.dto';
import { ToolStatus } from '../../../common/enums/tool-status.enum';


export class GetToolsQueryDto extends BaseQueryDto {
    @ApiPropertyOptional({ description: 'Filter by tool status', enum: ToolStatus, required: false })
    @IsOptional()
    @IsEnum(ToolStatus)
    status?: ToolStatus;
}
