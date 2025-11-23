import { EncryptionUtil } from '../../../../src/common/utils/encryption.util';

describe('EncryptionUtil', () => {
    describe('hashPassword', () => {
        it('should hash a password', async () => {
            const password = 'testPassword123';
            const hash = await EncryptionUtil.hashPassword(password);

            expect(hash).toBeDefined();
            expect(hash).not.toBe(password);
            expect(hash.length).toBeGreaterThan(0);
            expect(hash).toMatch(/^\$2[aby]\$/); // bcrypt hash format
        });

        it('should generate different hashes for the same password', async () => {
            const password = 'testPassword123';
            const hash1 = await EncryptionUtil.hashPassword(password);
            const hash2 = await EncryptionUtil.hashPassword(password);

            expect(hash1).not.toBe(hash2); // Due to different salts
        });

        it('should handle empty password', async () => {
            const password = '';
            const hash = await EncryptionUtil.hashPassword(password);

            expect(hash).toBeDefined();
            expect(hash).toMatch(/^\$2[aby]\$/);
        });

        it('should handle long passwords', async () => {
            const password = 'a'.repeat(100);
            const hash = await EncryptionUtil.hashPassword(password);

            expect(hash).toBeDefined();
            expect(hash).toMatch(/^\$2[aby]\$/);
        });

        it('should handle special characters', async () => {
            const password = '!@#$%^&*()_+-=[]{}|;:,.<>?';
            const hash = await EncryptionUtil.hashPassword(password);

            expect(hash).toBeDefined();
            expect(hash).toMatch(/^\$2[aby]\$/);
        });
    });

    describe('comparePassword', () => {
        it('should return true for matching password and hash', async () => {
            const password = 'testPassword123';
            const hash = await EncryptionUtil.hashPassword(password);

            const result = await EncryptionUtil.comparePassword(password, hash);

            expect(result).toBe(true);
        });

        it('should return false for non-matching password', async () => {
            const password = 'testPassword123';
            const wrongPassword = 'wrongPassword456';
            const hash = await EncryptionUtil.hashPassword(password);

            const result = await EncryptionUtil.comparePassword(wrongPassword, hash);

            expect(result).toBe(false);
        });

        it('should return false for empty password against hash', async () => {
            const password = 'testPassword123';
            const hash = await EncryptionUtil.hashPassword(password);

            const result = await EncryptionUtil.comparePassword('', hash);

            expect(result).toBe(false);
        });

        it('should handle case-sensitive comparison', async () => {
            const password = 'TestPassword123';
            const hash = await EncryptionUtil.hashPassword(password);

            const result1 = await EncryptionUtil.comparePassword('TestPassword123', hash);
            const result2 = await EncryptionUtil.comparePassword('testpassword123', hash);

            expect(result1).toBe(true);
            expect(result2).toBe(false);
        });

        it('should return false for invalid hash format', async () => {
            const password = 'testPassword123';
            const invalidHash = 'not-a-valid-hash';

            // bcrypt.compare returns false for invalid hashes instead of throwing
            const result = await EncryptionUtil.comparePassword(password, invalidHash);
            expect(result).toBe(false);
        });
    });

    describe('Integration', () => {
        it('should successfully hash and verify multiple passwords', async () => {
            const passwords = ['password1', 'password2', 'password3'];
            const hashes: string[] = [];

            // Hash all passwords
            for (const password of passwords) {
                const hash = await EncryptionUtil.hashPassword(password);
                hashes.push(hash);
            }

            // Verify each password matches its hash
            for (let i = 0; i < passwords.length; i++) {
                const result = await EncryptionUtil.comparePassword(passwords[i], hashes[i]);
                expect(result).toBe(true);
            }

            // Verify passwords don't match wrong hashes
            const wrongResult = await EncryptionUtil.comparePassword(passwords[0], hashes[1]);
            expect(wrongResult).toBe(false);
        });
    });
});
