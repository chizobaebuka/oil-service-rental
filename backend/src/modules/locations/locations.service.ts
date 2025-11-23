import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from './location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@Injectable()
export class LocationsService {
    constructor(
        @InjectRepository(Location)
        private locationsRepository: Repository<Location>,
    ) { }

    create(createLocationDto: CreateLocationDto): Promise<Location> {
        const location = this.locationsRepository.create(createLocationDto);
        return this.locationsRepository.save(location);
    }

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResult<Location>> {
        const { page = 1, limit = 10 } = paginationDto;
        const [data, total] = await this.locationsRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            relations: ['client'],
        });

        return {
            data,
            total,
            page,
            limit,
        };
    }

    findOne(id: string): Promise<Location | null> {
        return this.locationsRepository.findOne({ where: { id }, relations: ['client'] });
    }

    async remove(id: string): Promise<void> {
        await this.locationsRepository.delete(id);
    }
}
