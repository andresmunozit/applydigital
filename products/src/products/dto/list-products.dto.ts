// dto/list-products.dto.ts
import { IsInt, IsOptional, IsNumber, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class ListProductsDto {
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page?: number = 1;

  // Client may pass a larger limit; we clamp to 5 in service
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  limit?: number = 5;

  @IsOptional() @IsString()
  name?: string;

  @IsOptional() @IsString()
  sku?: string;

  @IsOptional() @IsString()
  category?: string;

  @IsOptional() @IsString()
  brand?: string;

  @IsOptional() @IsString()
  model?: string;

  @IsOptional() @IsString()
  color?: string;

  @IsOptional() @Type(() => Number) @IsNumber()
  minPrice?: number;

  @IsOptional() @Type(() => Number) @IsNumber()
  maxPrice?: number;

  @IsOptional() @IsString()
  currency?: string;
}
