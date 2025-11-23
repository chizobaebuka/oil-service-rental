import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { UsersService } from '../../../../src/modules/users/users.service';
import { User } from '../../../../src/modules/users/user.entity';
import { CreateUserDto } from '../../../../src/modules/users/dto/create-user.dto';
import { GetUsersQueryDto } from '../../../../src/modules/users/dto/get-users-query.dto';
import { UserRole } from '../../../../src/common/enums/role.enum';
import { EncryptionUtil } from '../../../../src/common/utils/encryption.util';

describe('UsersService', () => {
    let service: UsersService;
    let repository: jest.Mocked<Repository<User>>;

    const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        email: 'test@example.com',
        password: '$2b$10$hashedpassword',
        name: 'Test User',
        role: UserRole.ADMIN,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    const mockQueryBuilder = {
        andWhere: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn(),
    };

    beforeEach(async () => {
        const mockRepository = {
            create: jest.fn(),
            save: jest.fn(),
            findOneBy: jest.fn(),
            delete: jest.fn(),
            createQueryBuilder: jest.fn(() => mockQueryBuilder),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UsersService,
                {
                    provide: getRepositoryToken(User),
                    useValue: mockRepository,
                },
            ],
        }).compile();

        service = module.get<UsersService>(UsersService);
        repository = module.get(getRepositoryToken(User));

        // Reset mocks
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a user with hashed password', async () => {
            const createUserDto: CreateUserDto = {
                email: 'newuser@example.com',
                password: 'plainPassword123',
                name: 'New User',
                role: UserRole.TECHNICIAN,
            };

            const hashedPassword = '$2b$10$hashedpassword';
            jest.spyOn(EncryptionUtil, 'hashPassword').mockResolvedValue(hashedPassword);

            repository.create.mockReturnValue({
                ...createUserDto,
                password: hashedPassword,
            } as any);

            repository.save.mockResolvedValue({
                ...mockUser,
                ...createUserDto,
                password: hashedPassword,
            } as any);

            const result = await service.create(createUserDto);

            expect(EncryptionUtil.hashPassword).toHaveBeenCalledWith(createUserDto.password);
            expect(repository.create).toHaveBeenCalledWith({
                ...createUserDto,
                password: hashedPassword,
            });
            expect(repository.save).toHaveBeenCalled();
            expect(result.password).toBe(hashedPassword);
        });
    });

    describe('findAll', () => {
        it('should return paginated users', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10 };
            const users = [mockUser];

            mockQueryBuilder.getManyAndCount.mockResolvedValue([users, 1]);

            const result = await service.findAll(queryDto);

            expect(result).toEqual({
                data: users,
                total: 1,
                page: 1,
                limit: 10,
            });
            expect(mockQueryBuilder.skip).toHaveBeenCalledWith(0);
            expect(mockQueryBuilder.take).toHaveBeenCalledWith(10);
        });

        it('should filter by role', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10, role: UserRole.ADMIN };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.role = :role', { role: UserRole.ADMIN });
        });

        it('should filter by isActive', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10, isActive: true };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.isActive = :isActive', { isActive: true });
        });

        it('should filter by name', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10, name: 'Test' };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.name ILIKE :name', { name: '%Test%' });
        });

        it('should filter by email', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10, email: 'test@' };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.email ILIKE :email', { email: '%test@%' });
        });

        it('should search by name or email', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10, search: 'test' };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
                '(user.name ILIKE :search OR user.email ILIKE :search)',
                { search: '%test%' }
            );
        });

        it('should sort by specified field', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10, sortBy: 'name', sortOrder: 'ASC' };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('user.name', 'ASC');
        });

        it('should use default sorting when sortBy is not provided', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10 };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[mockUser], 1]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('user.createdAt', 'DESC');
        });

        it('should handle pagination correctly', async () => {
            const queryDto: GetUsersQueryDto = { page: 3, limit: 20 };

            mockQueryBuilder.getManyAndCount.mockResolvedValue([[], 0]);

            await service.findAll(queryDto);

            expect(mockQueryBuilder.skip).toHaveBeenCalledWith(40); // (3-1) * 20
            expect(mockQueryBuilder.take).toHaveBeenCalledWith(20);
        });
    });

    describe('findOne', () => {
        it('should return a user by id', async () => {
            repository.findOneBy.mockResolvedValue(mockUser as any);

            const result = await service.findOne(mockUser.id);

            expect(result).toEqual(mockUser);
            expect(repository.findOneBy).toHaveBeenCalledWith({ id: mockUser.id });
        });

        it('should return null if user not found', async () => {
            repository.findOneBy.mockResolvedValue(null);

            const result = await service.findOne('non-existent-id');

            expect(result).toBeNull();
        });
    });

    describe('findByEmail', () => {
        it('should return a user by email', async () => {
            repository.findOneBy.mockResolvedValue(mockUser as any);

            const result = await service.findByEmail(mockUser.email);

            expect(result).toEqual(mockUser);
            expect(repository.findOneBy).toHaveBeenCalledWith({ email: mockUser.email });
        });

        it('should return null if user not found', async () => {
            repository.findOneBy.mockResolvedValue(null);

            const result = await service.findByEmail('nonexistent@example.com');

            expect(result).toBeNull();
        });
    });

    describe('remove', () => {
        it('should delete a user', async () => {
            repository.delete.mockResolvedValue({ affected: 1 } as any);

            await service.remove(mockUser.id);

            expect(repository.delete).toHaveBeenCalledWith(mockUser.id);
        });
    });
});
