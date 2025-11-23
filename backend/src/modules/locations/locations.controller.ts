import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { Location as LocationEntity } from './location.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@ApiTags('locations')
@Controller('locations')
export class LocationsController {
    constructor(private readonly locationsService: LocationsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new location' })
    @ApiResponse({ status: 201, description: 'The location has been successfully created.', type: LocationEntity })
    create(@Body() createLocationDto: CreateLocationDto): Promise<LocationEntity> {
        return this.locationsService.create(createLocationDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all locations' })
    @ApiResponse({ status: 200, description: 'Return all locations (paginated).' })
    findAll(@Query() paginationDto: PaginationDto): Promise<PaginatedResult<LocationEntity>> {
        return this.locationsService.findAll(paginationDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a location by id' })
    @ApiResponse({ status: 200, description: 'Return the location.', type: LocationEntity })
    @ApiResponse({ status: 404, description: 'Location not found.' })
    findOne(@Param('id') id: string): Promise<LocationEntity | null> {
        return this.locationsService.findOne(id);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a location' })
    @ApiResponse({ status: 200, description: 'The location has been successfully deleted.' })
    remove(@Param('id') id: string): Promise<void> {
        return this.locationsService.remove(id);
    }
}
