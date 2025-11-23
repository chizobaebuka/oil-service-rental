import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InventoryTransaction } from './inventory-transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class InventoryService {
    constructor(
        @InjectRepository(InventoryTransaction)
        private transactionsRepository: Repository<InventoryTransaction>,
    ) { }

    create(createTransactionDto: CreateTransactionDto, userId: string): Promise<InventoryTransaction> {
        const transaction = this.transactionsRepository.create({
            ...createTransactionDto,
            userId,
        });
        return this.transactionsRepository.save(transaction);
    }

    findByJob(jobId: string): Promise<InventoryTransaction[]> {
        return this.transactionsRepository.find({ where: { jobId }, relations: ['tool', 'user'] });
    }

    findByTool(toolId: string): Promise<InventoryTransaction[]> {
        return this.transactionsRepository.find({ where: { toolId }, relations: ['job', 'user'] });
    }
}
