import { IsNotEmpty, IsString, IsInt } from 'class-validator';

export class CreateSalaDto {
  @IsNotEmpty({ message: 'O número da sala é obrigatório.' })
  numero: string;

  @IsNotEmpty({ message: 'A capacidade da sala é obrigatória.' })
  capacidade: string;

  @IsNotEmpty({ message: 'O tipo da sala é obrigatório.' })
  @IsString({ message: 'O tipo da sala deve ser uma string.' })
  tipo: string;
}