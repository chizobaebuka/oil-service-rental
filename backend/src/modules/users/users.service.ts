import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { GetUsersQueryDto } from './dto/get-users-query.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';
import { EncryptionUtil } from '../../common/utils/encryption.util';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const hashedPassword = await EncryptionUtil.hashPassword(createUserDto.password);
        const user = this.usersRepository.create({
            ...createUserDto,
            password: hashedPassword,
        });
        return this.usersRepository.save(user);
    }

    async findAll(queryDto: GetUsersQueryDto): Promise<PaginatedResult<User>> {
        const { page = 1, limit = 10, role, isActive, search, sortBy, sortOrder = 'DESC', name, email } = queryDto;

        const queryBuilder = this.usersRepository.createQueryBuilder('user');

        if (role) {
            queryBuilder.andWhere('user.role = :role', { role });
        }

        if (name) {
            queryBuilder.andWhere('user.name ILIKE :name', { name: `%${name}%` });
        }

        if (email) {
            queryBuilder.andWhere('user.email ILIKE :email', { email: `%${email}%` });
        }

        if (isActive !== undefined) {
            queryBuilder.andWhere('user.isActive = :isActive', { isActive });
        }

        if (search) {
            queryBuilder.andWhere('(user.name ILIKE :search OR user.email ILIKE :search)', { search: `%${search}%` });
        }

        if (sortBy) {
            queryBuilder.orderBy(`user.${sortBy}`, sortOrder);
        } else {
            queryBuilder.orderBy('user.createdAt', 'DESC');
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

    findOne(id: string): Promise<User | null> {
        return this.usersRepository.findOneBy({ id });
    }

    findByEmail(email: string): Promise<User | null> {
        return this.usersRepository.findOneBy({ email });
    }

    async remove(id: string): Promise<void> {
        await this.usersRepository.delete(id);
    }
}
