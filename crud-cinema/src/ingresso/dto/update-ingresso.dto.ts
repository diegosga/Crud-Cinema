import { PartialType } from '@nestjs/mapped-types';
import { CreateIngressoDto } from './create-ingresso.dto';
import { IsOptional, IsInt, IsString, IsDateString } from 'class-validator';

export class UpdateIngressoDto extends PartialType(CreateIngressoDto) {
  
  @IsOptional()
  sessaoId?: string;

  @IsOptional()
  cliente?: string;

  @IsOptional()
  @IsString({ message: 'O CPF deve ser uma string.' })
  cpf?: string;

  @IsOptional()
  @IsString({ message: 'O assento deve ser uma string.' })
  assento?: string;

  @IsOptional()
  @IsString({ message: 'O pagamento deve ser uma string.' })
  pagamento?: string;

  @IsOptional()
  @IsDateString({}, { message: 'A data de criação deve ser uma string de data válida (ISO 8601).' })
  createdAt?: string;

  @IsOptional()
  @IsDateString({}, { message: 'A data de atualização deve ser uma string de data válida (ISO 8601).' })
  updatedAt?: string;
}

