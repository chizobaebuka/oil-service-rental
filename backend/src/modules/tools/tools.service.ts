import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tool } from './tool.entity';
import { CreateToolDto } from './dto/create-tool.dto';
import { GetToolsQueryDto } from './dto/get-tools-query.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@Injectable()
export class ToolsService {
    constructor(
        @InjectRepository(Tool)
        private toolsRepository: Repository<Tool>,
    ) { }

    create(createToolDto: CreateToolDto): Promise<Tool> {
        const tool = this.toolsRepository.create(createToolDto);
        return this.toolsRepository.save(tool);
    }

    async findAll(queryDto: GetToolsQueryDto): Promise<PaginatedResult<Tool>> {
        const { page = 1, limit = 10, status, search, sortBy, sortOrder = 'DESC' } = queryDto;

        const queryBuilder = this.toolsRepository.createQueryBuilder('tool');

        if (status) {
            queryBuilder.andWhere('tool.status = :status', { status });
        }

        if (search) {
            queryBuilder.andWhere('(tool.name ILIKE :search OR tool.serialNumber ILIKE :search OR tool.category ILIKE :search)', { search: `%${search}%` });
        }

        if (sortBy) {
            queryBuilder.orderBy(`tool.${sortBy}`, sortOrder);
        } else {
            queryBuilder.orderBy('tool.createdAt', 'DESC');
        }

        const [data, total] = await queryBuilder
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();

        return {
            data,
            total,
            page,
            limit,
        };
    }

    findOne(id: string): Promise<Tool | null> {
        return this.toolsRepository.findOneBy({ id });
    }

    async remove(id: string): Promise<void> {
        await this.toolsRepository.delete(id);
    }
}
