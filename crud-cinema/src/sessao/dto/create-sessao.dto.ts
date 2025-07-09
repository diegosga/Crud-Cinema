import { IsNotEmpty, IsInt, IsNumber, IsString, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSessaoDto {
  @IsNotEmpty({ message: 'A data e hora da sessão é obrigatória.' })
  @IsDateString({}, { message: 'A data e hora deve ser uma string de data válida (ISO 8601).' })
  dataHora: string; // Usamos string para o DTO e faremos a conversão para Date no serviço/controlador, se necessário.

  @IsNotEmpty({ message: 'O ID da sala é obrigatório.' })
  salaNum: string;

  @IsNotEmpty({ message: 'O preço da sessão é obrigatório.' })
  @IsNumber({}, { message: 'O preço deve ser um número.' })
  @Type(() => Number) // Garante que o valor seja transformado em número
  preco: number;

  @IsNotEmpty({ message: 'O idioma da sessão é obrigatório.' })
  @IsString({ message: 'O idioma deve ser uma string.' })
  idioma: string;

  @IsNotEmpty({ message: 'O formato da sessão é obrigatório.' })
  @IsString({ message: 'O formato deve ser uma string.' })
  formato: string;

  @IsNotEmpty({ message: 'O ID do filme é obrigatório.' })
  filmeNome: string;

  // createdAt e updatedAt são geralmente gerados automaticamente pelo banco de dados (Prisma, neste caso)
  // e não são campos para serem passados diretamente no DTO de criação.
  // Se você precisar que eles sejam definidos manualmente, remova os comentários e adicione as validações apropriadas.
  // @IsOptional()
  // @IsDateString()
  // createdAt?: string;

  // @IsOptional()
  // @IsDateString()
  // updatedAt?: string;
}