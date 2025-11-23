import * as QRCode from 'qrcode';

export interface QRCodeOptions {
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
    width?: number;
    color?: {
        dark?: string;
        light?: string;
    };
}

/**
 * Generate a QR code as a data URL (base64 encoded image)
 * @param data - The data to encode in the QR code
 * @param options - Optional QR code generation options
 * @returns Promise resolving to a data URL string
 */
export async function generateQRCodeDataUrl(
    data: string,
    options?: QRCodeOptions,
): Promise<string> {
    const qrOptions: QRCode.QRCodeToDataURLOptions = {
        errorCorrectionLevel: options?.errorCorrectionLevel || 'M',
        width: options?.width || 300,
        color: {
            dark: options?.color?.dark || '#000000',
            light: options?.color?.light || '#FFFFFF',
        },
    };

    return QRCode.toDataURL(data, qrOptions);
}

/**
 * Generate a QR code as a buffer (useful for file storage)
 * @param data - The data to encode in the QR code
 * @param options - Optional QR code generation options
 * @returns Promise resolving to a Buffer
 */
export async function generateQRCodeBuffer(
    data: string,
    options?: QRCodeOptions,
): Promise<Buffer> {
    const qrOptions: QRCode.QRCodeToBufferOptions = {
        errorCorrectionLevel: options?.errorCorrectionLevel || 'M',
        width: options?.width || 300,
        color: {
            dark: options?.color?.dark || '#000000',
            light: options?.color?.light || '#FFFFFF',
        },
    };

    return QRCode.toBuffer(data, qrOptions);
}

/**
 * Generate a QR code as an SVG string
 * @param data - The data to encode in the QR code
 * @param options - Optional QR code generation options
 * @returns Promise resolving to an SVG string
 */
export async function generateQRCodeSVG(
    data: string,
    options?: QRCodeOptions,
): Promise<string> {
    const qrOptions: QRCode.QRCodeToStringOptions = {
        type: 'svg',
        errorCorrectionLevel: options?.errorCorrectionLevel || 'M',
        width: options?.width || 300,
        color: {
            dark: options?.color?.dark || '#000000',
            light: options?.color?.light || '#FFFFFF',
        },
    };

    return QRCode.toString(data, qrOptions);
}
