import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaymentType, PaymentStatus } from '../../../common/enums/payment.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePaymentDto {
    @ApiProperty({ description: 'The job ID associated with the payment' })
    @IsUUID()
    jobId: string;

    @ApiProperty({ description: 'The amount of the payment' })
    @IsNumber()
    amount: number;

    @ApiProperty({ description: 'The currency of the payment' })
    @IsString()
    @IsNotEmpty()
    currency: string;

    @ApiProperty({ enum: PaymentType, description: 'The type of the payment' })
    @IsEnum(PaymentType)
    type: PaymentType;

    @ApiPropertyOptional({ enum: PaymentStatus, description: 'The status of the payment' })
    @IsEnum(PaymentStatus)
    @IsOptional()
    status?: PaymentStatus;
}
