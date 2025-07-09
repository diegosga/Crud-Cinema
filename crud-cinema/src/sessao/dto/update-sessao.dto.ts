import { IsOptional, IsInt, IsNumber, IsString, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateSessaoDto {
  @IsOptional()
  @IsDateString({}, { message: 'A data e hora deve ser uma string de data válida (ISO 8601).' })
  dataHora?: string;

  @IsOptional()
  @IsInt({ message: 'O ID da sala deve ser um número inteiro.' })
  @Type(() => Number)
  salaId?: number;

  @IsOptional()
  @IsNumber({}, { message: 'O preço deve ser um número.' })
  @Type(() => Number)
  preco?: number;

  @IsOptional()
  @IsString({ message: 'O idioma deve ser uma string.' })
  idioma?: string;

  @IsOptional()
  @IsString({ message: 'O formato deve ser uma string.' })
  formato?: string;

  @IsOptional()
  @IsInt({ message: 'O ID do filme deve ser um número inteiro.' })
  @Type(() => Number)
  filmeId?: number;
}