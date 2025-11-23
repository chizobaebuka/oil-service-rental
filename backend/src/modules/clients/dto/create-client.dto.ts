import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClientDto {
    @ApiProperty({ description: 'The name of the client' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'The contact person for the client' })
    @IsString()
    @IsNotEmpty()
    contactPerson: string;

    @ApiProperty({ description: 'The contact email for the client' })
    @IsEmail()
    contactEmail: string;

    @ApiProperty({ description: 'The billing address for the client' })
    @IsString()
    @IsNotEmpty()
    billingAddress: string;
}
