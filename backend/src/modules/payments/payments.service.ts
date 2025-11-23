import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@Injectable()
export class PaymentsService {
    constructor(
        @InjectRepository(Payment)
        private paymentsRepository: Repository<Payment>,
    ) { }

    create(createPaymentDto: CreatePaymentDto): Promise<Payment> {
        const payment = this.paymentsRepository.create(createPaymentDto);
        return this.paymentsRepository.save(payment);
    }

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResult<Payment>> {
        const { page = 1, limit = 10 } = paginationDto;
        const [data, total] = await this.paymentsRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            relations: ['job'],
        });

        return {
            data,
            total,
            page,
            limit,
        };
    }

    findOne(id: string): Promise<Payment | null> {
        return this.paymentsRepository.findOne({ where: { id }, relations: ['job'] });
    }

    findByJob(jobId: string): Promise<Payment[]> {
        return this.paymentsRepository.find({ where: { jobId } });
    }
}
