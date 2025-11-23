import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../../../../src/modules/auth/auth.service';
import { UsersService } from '../../../../src/modules/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { EncryptionUtil } from '../../../../src/common/utils/encryption.util';
import { UserRole } from '../../../../src/common/enums/role.enum';

describe('AuthService', () => {
    let service: AuthService;
    let usersService: jest.Mocked<UsersService>;
    let jwtService: jest.Mocked<JwtService>;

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

    beforeEach(async () => {
        const mockUsersService = {
            findByEmail: jest.fn(),
        };

        const mockJwtService = {
            sign: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AuthService,
                {
                    provide: UsersService,
                    useValue: mockUsersService,
                },
                {
                    provide: JwtService,
                    useValue: mockJwtService,
                },
            ],
        }).compile();

        service = module.get<AuthService>(AuthService);
        usersService = module.get(UsersService);
        jwtService = module.get(JwtService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('validateUser', () => {
        it('should return user without password when credentials are valid', async () => {
            const email = 'test@example.com';
            const password = 'correctPassword';

            usersService.findByEmail.mockResolvedValue(mockUser);
            jest.spyOn(EncryptionUtil, 'comparePassword').mockResolvedValue(true);

            const result = await service.validateUser(email, password);

            expect(result).toBeDefined();
            expect(result.password).toBeUndefined();
            expect(result.email).toBe(email);
            expect(result.id).toBe(mockUser.id);
            expect(usersService.findByEmail).toHaveBeenCalledWith(email);
        });

        it('should return null when user is not found', async () => {
            const email = 'nonexistent@example.com';
            const password = 'anyPassword';

            usersService.findByEmail.mockResolvedValue(null);

            const result = await service.validateUser(email, password);

            expect(result).toBeNull();
            expect(usersService.findByEmail).toHaveBeenCalledWith(email);
        });

        it('should return null when password is incorrect', async () => {
            const email = 'test@example.com';
            const password = 'wrongPassword';

            usersService.findByEmail.mockResolvedValue(mockUser);
            jest.spyOn(EncryptionUtil, 'comparePassword').mockResolvedValue(false);

            const result = await service.validateUser(email, password);

            expect(result).toBeNull();
            expect(usersService.findByEmail).toHaveBeenCalledWith(email);
        });

        it('should handle empty email', async () => {
            const email = '';
            const password = 'anyPassword';

            usersService.findByEmail.mockResolvedValue(null);

            const result = await service.validateUser(email, password);

            expect(result).toBeNull();
        });

        it('should handle empty password', async () => {
            const email = 'test@example.com';
            const password = '';

            usersService.findByEmail.mockResolvedValue(mockUser);
            jest.spyOn(EncryptionUtil, 'comparePassword').mockResolvedValue(false);

            const result = await service.validateUser(email, password);

            expect(result).toBeNull();
        });
    });

    describe('login', () => {
        it('should return access token with correct payload', async () => {
            const user = {
                id: mockUser.id,
                email: mockUser.email,
                role: mockUser.role,
            } as any;

            const expectedToken = 'jwt.token.here';
            jwtService.sign.mockReturnValue(expectedToken);

            const result = await service.login(user);

            expect(result).toEqual({ access_token: expectedToken });
            expect(jwtService.sign).toHaveBeenCalledWith({
                email: user.email,
                sub: user.id,
                role: user.role,
            });
        });

        it('should include user role in JWT payload', async () => {
            const user = {
                id: '123',
                email: 'admin@example.com',
                role: UserRole.ADMIN,
            } as any;

            jwtService.sign.mockReturnValue('token');

            await service.login(user);

            expect(jwtService.sign).toHaveBeenCalledWith(
                expect.objectContaining({
                    role: UserRole.ADMIN,
                })
            );
        });

        it('should use user id as sub claim', async () => {
            const user = {
                id: 'user-id-123',
                email: 'test@example.com',
                role: UserRole.STORE_MANAGER,
            } as any;

            jwtService.sign.mockReturnValue('token');

            await service.login(user);

            expect(jwtService.sign).toHaveBeenCalledWith(
                expect.objectContaining({
                    sub: 'user-id-123',
                })
            );
        });
    });
});
