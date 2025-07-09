import { IsNotEmpty, IsOptional, IsString, IsInt } from 'class-validator';
export class CreateFilmeDto {

    @IsNotEmpty({ message: 'O título do filme é obrigatório.' })
    @IsString({ message: 'O título do filme deve ser uma string.' })
    titulo: string;


    @IsOptional()
    @IsString({ message: 'O genero do filme deve ser uma string.' })
    genero: string;

    @IsOptional()
    @IsString({ message: 'A sinopse do filme deve ser uma string.' })
    desc: string;

    @IsString({ message: 'A classificação do filme deve ser uma string.' })
    classif: string;

    @IsInt({ message: 'O ano do filme deve ser um número inteiro.' })
    @IsNotEmpty({ message: 'O ano do filme é obrigatório.' })
    ano: number;
}
