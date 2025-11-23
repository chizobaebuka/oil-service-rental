import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from '../../../../src/modules/users/users.controller';
import { UsersService } from '../../../../src/modules/users/users.service';
import { CreateUserDto } from '../../../../src/modules/users/dto/create-user.dto';
import { GetUsersQueryDto } from '../../../../src/modules/users/dto/get-users-query.dto';
import { UserRole } from '../../../../src/common/enums/role.enum';
import { JwtAuthGuard } from '../../../../src/common/guards/jwt-auth.guard';

describe('UsersController', () => {
    let controller: UsersController;
    let service: jest.Mocked<UsersService>;

    const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        email: 'test@example.com',
        name: 'Test User',
        role: UserRole.ADMIN,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    beforeEach(async () => {
        const mockService = {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            remove: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            controllers: [UsersController],
            providers: [
                {
                    provide: UsersService,
                    useValue: mockService,
                },
            ],
        })
            .overrideGuard(JwtAuthGuard)
            .useValue({ canActivate: jest.fn(() => true) })
            .compile();

        controller = module.get<UsersController>(UsersController);
        service = module.get(UsersService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should create a new user', async () => {
            const createUserDto: CreateUserDto = {
                email: 'newuser@example.com',
                password: 'password123',
                name: 'New User',
                role: UserRole.TECHNICIAN,
            };

            service.create.mockResolvedValue(mockUser as any);

            const result = await controller.create(createUserDto);

            expect(result).toEqual(mockUser);
            expect(service.create).toHaveBeenCalledWith(createUserDto);
        });
    });

    describe('findAll', () => {
        it('should return paginated users', async () => {
            const queryDto: GetUsersQueryDto = { page: 1, limit: 10 };
            const paginatedResult = {
                data: [mockUser],
                total: 1,
                page: 1,
                limit: 10,
            };

            service.findAll.mockResolvedValue(paginatedResult as any);

            const result = await controller.findAll(queryDto);

            expect(result).toEqual(paginatedResult);
            expect(service.findAll).toHaveBeenCalledWith(queryDto);
        });

        it('should pass query parameters to service', async () => {
            const queryDto: GetUsersQueryDto = {
                page: 2,
                limit: 20,
                role: UserRole.ADMIN,
                isActive: true,
                search: 'test',
            };

            service.findAll.mockResolvedValue({ data: [], total: 0, page: 2, limit: 20 });

            await controller.findAll(queryDto);

            expect(service.findAll).toHaveBeenCalledWith(queryDto);
        });
    });

    describe('findOne', () => {
        it('should return a user by id', async () => {
            service.findOne.mockResolvedValue(mockUser as any);

            const result = await controller.findOne(mockUser.id);

            expect(result).toEqual(mockUser);
            expect(service.findOne).toHaveBeenCalledWith(mockUser.id);
        });

        it('should return null if user not found', async () => {
            service.findOne.mockResolvedValue(null);

            const result = await controller.findOne('non-existent-id');

            expect(result).toBeNull();
        });
    });

    describe('remove', () => {
        it('should delete a user', async () => {
            service.remove.mockResolvedValue(undefined);

            await controller.remove(mockUser.id);

            expect(service.remove).toHaveBeenCalledWith(mockUser.id);
        });
    });
});
