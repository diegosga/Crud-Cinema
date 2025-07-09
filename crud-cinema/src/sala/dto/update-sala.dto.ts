import { PartialType } from '@nestjs/mapped-types';
import { CreateSalaDto } from './create-sala.dto';
import { IsOptional, IsString, IsInt } from 'class-validator';

export class UpdateSalaDto extends PartialType(CreateSalaDto) {
  @IsOptional()
  numero?: string;

  @IsOptional()
  capacidade?: string;

  @IsOptional()
  @IsString({ message: 'O tipo da sala deve ser uma string.' })
  tipo?: string;
}
