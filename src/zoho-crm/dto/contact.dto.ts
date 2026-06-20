import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateContactDto {
  @ApiProperty({ description: 'Contact last name (required)' })
  @IsString()
  Last_Name: string;

  @ApiPropertyOptional() @IsOptional() @IsString() First_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsEmail() Email?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Mobile?: string;
  @ApiPropertyOptional({ description: 'Associated account/company name' })
  @IsOptional() @IsString() Account_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Title?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Department?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Lead_Source?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}

export class UpdateContactDto {
  @ApiPropertyOptional() @IsOptional() @IsString() First_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Last_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsEmail() Email?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Mobile?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Account_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Title?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Department?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Lead_Source?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}
