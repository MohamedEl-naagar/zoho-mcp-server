import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAccountDto {
  @ApiProperty({ description: 'Account / company name (required)' })
  @IsString() Account_Name: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Website?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Industry?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() Annual_Revenue?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() No_of_Employees?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Billing_Street?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Billing_City?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Billing_State?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Billing_Code?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Billing_Country?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}

export class UpdateAccountDto {
  @ApiPropertyOptional() @IsOptional() @IsString() Account_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Website?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Industry?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() Annual_Revenue?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() No_of_Employees?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}
