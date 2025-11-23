import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../../../../src/modules/auth/auth.controller';
import { AuthService } from '../../../../src/modules/auth/auth.service';
import { UsersService } from '../../../../src/modules/users/users.service';
import { CreateUserDto } from '../../../../src/modules/users/dto/create-user.dto';
import { UserRole } from '../../../../src/common/enums/role.enum';

describe('AuthController', () => {
    let controller: AuthController;
    let authService: jest.Mocked<AuthService>;
    let usersService: jest.Mocked<UsersService>;

    const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        email: 'test@example.com',
        name: 'Test User',
        role: UserRole.ADMIN,
    };

    beforeEach(async () => {
        const mockAuthService = {
            validateUser: jest.fn(),
            login: jest.fn(),
        };

        const mockUsersService = {
            create: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthController],
            providers: [
                {
                    provide: AuthService,
                    useValue: mockAuthService,
                },
                {
                    provide: UsersService,
                    useValue: mockUsersService,
                },
            ],
        }).compile();

        controller = module.get<AuthController>(AuthController);
        authService = module.get(AuthService);
        usersService = module.get(UsersService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('login', () => {
        it('should return access token when credentials are valid', async () => {
            const loginDto = { email: 'test@example.com', password: 'password123' };
            const expectedResult = { access_token: 'jwt.token.here' };

            authService.validateUser.mockResolvedValue(mockUser);
            authService.login.mockResolvedValue(expectedResult);

            const result = await controller.login(loginDto);

            expect(result).toEqual(expectedResult);
            expect(authService.validateUser).toHaveBeenCalledWith(loginDto.email, loginDto.password);
            expect(authService.login).toHaveBeenCalledWith(mockUser);
        });

        it('should throw error when credentials are invalid', async () => {
            const loginDto = { email: 'test@example.com', password: 'wrongpassword' };

            authService.validateUser.mockResolvedValue(null);

            await expect(controller.login(loginDto)).rejects.toThrow('Invalid credentials');
            expect(authService.validateUser).toHaveBeenCalledWith(loginDto.email, loginDto.password);
            expect(authService.login).not.toHaveBeenCalled();
        });
    });

    describe('register', () => {
        it('should create a new user', async () => {
            const createUserDto: CreateUserDto = {
                email: 'newuser@example.com',
                password: 'password123',
                name: 'New User',
                role: UserRole.TECHNICIAN,
            };

            const createdUser = {
                ...createUserDto,
                id: 'new-user-id',
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            usersService.create.mockResolvedValue(createdUser as any);

            const result = await controller.register(createUserDto);

            expect(result).toEqual(createdUser);
            expect(usersService.create).toHaveBeenCalledWith(createUserDto);
        });
    });
});
