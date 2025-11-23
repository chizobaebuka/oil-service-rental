import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { Client } from './client.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@ApiTags('clients')
@Controller('clients')
export class ClientsController {
    constructor(private readonly clientsService: ClientsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new client' })
    @ApiResponse({ status: 201, description: 'The client has been successfully created.', type: Client })
    create(@Body() createClientDto: CreateClientDto): Promise<Client> {
        return this.clientsService.create(createClientDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all clients' })
    @ApiResponse({ status: 200, description: 'Return all clients (paginated).' })
    findAll(@Query() paginationDto: PaginationDto): Promise<PaginatedResult<Client>> {
        return this.clientsService.findAll(paginationDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a client by id' })
    @ApiResponse({ status: 200, description: 'Return the client.', type: Client })
    @ApiResponse({ status: 404, description: 'Client not found.' })
    findOne(@Param('id') id: string): Promise<Client | null> {
        return this.clientsService.findOne(id);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a client' })
    @ApiResponse({ status: 200, description: 'The client has been successfully deleted.' })
    remove(@Param('id') id: string): Promise<void> {
        return this.clientsService.remove(id);
    }
}
