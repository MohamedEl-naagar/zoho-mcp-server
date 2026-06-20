import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateDealDto {
  @ApiProperty() @IsString() Deal_Name: string;
  @ApiProperty({ description: 'e.g. "Qualification", "Closed Won"' }) @IsString() Stage: string;
  @ApiProperty({ description: 'YYYY-MM-DD' }) @IsString() Closing_Date: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() Amount?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Account_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Contact_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Lead_Source?: string;
  @ApiPropertyOptional({ minimum: 0, maximum: 100 })
  @IsOptional() @IsNumber() @Min(0) @Max(100) Probability?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}

export class UpdateDealDto {
  @ApiPropertyOptional() @IsOptional() @IsString() Deal_Name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Stage?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() Closing_Date?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() Amount?: number;
  @ApiPropertyOptional({ minimum: 0, maximum: 100 })
  @IsOptional() @IsNumber() @Min(0) @Max(100) Probability?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() Description?: string;
}
