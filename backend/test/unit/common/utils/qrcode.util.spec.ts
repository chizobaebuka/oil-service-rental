import { generateQRCodeDataUrl, generateQRCodeBuffer, generateQRCodeSVG } from '../../../../src/common/utils/qrcode.util';

describe('QRCode Utility', () => {
    describe('generateQRCodeDataUrl', () => {
        it('should generate a valid data URL', async () => {
            const data = 'https://example.com';
            const result = await generateQRCodeDataUrl(data);

            expect(result).toBeDefined();
            expect(result).toMatch(/^data:image\/png;base64,/);
        });

        it('should generate QR code with custom options', async () => {
            const data = 'https://example.com';
            const options = {
                errorCorrectionLevel: 'H' as const,
                width: 500,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF',
                },
            };

            const result = await generateQRCodeDataUrl(data, options);

            expect(result).toBeDefined();
            expect(result).toMatch(/^data:image\/png;base64,/);
        });

        it('should use default options when not provided', async () => {
            const data = 'test-data';
            const result = await generateQRCodeDataUrl(data);

            expect(result).toBeDefined();
            expect(result).toMatch(/^data:image\/png;base64,/);
        });

        it('should handle long URLs', async () => {
            const longUrl = 'https://example.com/' + 'a'.repeat(1000);
            const result = await generateQRCodeDataUrl(longUrl);

            expect(result).toBeDefined();
            expect(result).toMatch(/^data:image\/png;base64,/);
        });
    });

    describe('generateQRCodeBuffer', () => {
        it('should generate a valid buffer', async () => {
            const data = 'https://example.com';
            const result = await generateQRCodeBuffer(data);

            expect(result).toBeDefined();
            expect(Buffer.isBuffer(result)).toBe(true);
            expect(result.length).toBeGreaterThan(0);
        });

        it('should generate buffer with custom options', async () => {
            const data = 'https://example.com';
            const options = {
                errorCorrectionLevel: 'L' as const,
                width: 200,
            };

            const result = await generateQRCodeBuffer(data, options);

            expect(result).toBeDefined();
            expect(Buffer.isBuffer(result)).toBe(true);
        });

        it('should generate different sized buffers based on width', async () => {
            const data = 'test';
            const smallBuffer = await generateQRCodeBuffer(data, { width: 100 });
            const largeBuffer = await generateQRCodeBuffer(data, { width: 500 });

            expect(smallBuffer.length).toBeLessThan(largeBuffer.length);
        });
    });

    describe('generateQRCodeSVG', () => {
        it('should generate a valid SVG string', async () => {
            const data = 'https://example.com';
            const result = await generateQRCodeSVG(data);

            expect(result).toBeDefined();
            expect(typeof result).toBe('string');
            expect(result).toContain('<svg');
            expect(result).toContain('</svg>');
        });

        it('should generate SVG with custom options', async () => {
            const data = 'https://example.com';
            const options = {
                errorCorrectionLevel: 'Q' as const,
                width: 400,
                color: {
                    dark: '#FF0000',
                    light: '#00FF00',
                },
            };

            const result = await generateQRCodeSVG(data, options);

            expect(result).toBeDefined();
            expect(result).toContain('<svg');
        });

        it('should handle special characters in data', async () => {
            const data = 'https://example.com?param=value&other=123';
            const result = await generateQRCodeSVG(data);

            expect(result).toBeDefined();
            expect(result).toContain('<svg');
        });
    });

    describe('Error Correction Levels', () => {
        it('should support all error correction levels', async () => {
            const data = 'test';
            const levels = ['L', 'M', 'Q', 'H'] as const;

            for (const level of levels) {
                const result = await generateQRCodeDataUrl(data, {
                    errorCorrectionLevel: level,
                });
                expect(result).toBeDefined();
            }
        });
    });
});
