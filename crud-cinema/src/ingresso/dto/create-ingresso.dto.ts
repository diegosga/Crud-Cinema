import { IsNotEmpty, IsInt, IsString, IsOptional, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateIngressoDto {
  @IsNotEmpty({ message: 'O ID da sessão é obrigatório.' })
  sessaoId: string;

  @IsNotEmpty({ message: 'O Nome do cliente é obrigatório.' })
  cliente: string;

  @IsNotEmpty({ message: 'O CPF é obrigatório.' })
  @IsString({ message: 'O CPF deve ser uma string.' })
  cpf: string;

  @IsNotEmpty({ message: 'O assento é obrigatório.' })
  @IsString({ message: 'O assento deve ser uma string.' })
  assento: string;

  @IsNotEmpty({ message: 'O método de pagamento é obrigatório.' })
  @IsString({ message: 'O pagamento deve ser uma string.' })
  pagamento: string;


}