import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@Injectable()
export class ClientsService {
    constructor(
        @InjectRepository(Client)
        private clientsRepository: Repository<Client>,
    ) { }

    create(createClientDto: CreateClientDto): Promise<Client> {
        const client = this.clientsRepository.create(createClientDto);
        return this.clientsRepository.save(client);
    }

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResult<Client>> {
        const { page = 1, limit = 10 } = paginationDto;
        const [data, total] = await this.clientsRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            data,
            total,
            page,
            limit,
        };
    }

    findOne(id: string): Promise<Client | null> {
        return this.clientsRepository.findOneBy({ id });
    }

    async remove(id: string): Promise<void> {
        await this.clientsRepository.delete(id);
    }
}
