import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsOptional, IsString, IsInt } from 'class-validator';

export class CreateLeadDto {
  @ApiProperty() @IsString() Last_Name: string;
  @ApiProperty() @IsString() Company: string;
  @ApiPropertyOptional() @IsOptional() @IsString() First_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsEmail() Email?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Mobile?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Lead_Source?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Lead_Status?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Industry?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() Annual_Revenue?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() No_of_Employees?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Rating?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Website?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}

export class UpdateLeadDto {
  @ApiPropertyOptional() @IsOptional() @IsString() Last_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Company?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() First_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsEmail() Email?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Lead_Status?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Industry?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() Annual_Revenue?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}
