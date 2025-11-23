import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { ToolsService } from './tools.service';
import { CreateToolDto } from './dto/create-tool.dto';
import { Tool } from './tool.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { GetToolsQueryDto } from './dto/get-tools-query.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@ApiTags('tools')
@Controller('tools')
export class ToolsController {
    constructor(private readonly toolsService: ToolsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new tool' })
    @ApiResponse({ status: 201, description: 'The tool has been successfully created.', type: Tool })
    create(@Body() createToolDto: CreateToolDto): Promise<Tool> {
        return this.toolsService.create(createToolDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all tools' })
    @ApiResponse({ status: 200, description: 'Return all tools (paginated).' })
    findAll(@Query() queryDto: GetToolsQueryDto): Promise<PaginatedResult<Tool>> {
        return this.toolsService.findAll(queryDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a tool by id' })
    @ApiResponse({ status: 200, description: 'Return the tool.', type: Tool })
    @ApiResponse({ status: 404, description: 'Tool not found.' })
    findOne(@Param('id') id: string): Promise<Tool | null> {
        return this.toolsService.findOne(id);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a tool' })
    @ApiResponse({ status: 200, description: 'The tool has been successfully deleted.' })
    remove(@Param('id') id: string): Promise<void> {
        return this.toolsService.remove(id);
    }
}
