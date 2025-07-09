import { PartialType } from '@nestjs/mapped-types';
import { CreateFilmeDto } from './create-filme.dto';
import { IsOptional, IsString, IsInt } from 'class-validator';

export class UpdateFilmeDto extends PartialType(CreateFilmeDto) {

    @IsOptional()
    @IsString({ message: 'O título do filme deve ser uma string.' })
    titulo?: string;


    @IsOptional()
    @IsString({ message: 'O genero do filme deve ser uma string.' })
    genero?: string;

    @IsOptional()
    @IsString({ message: 'A sinopse do filme deve ser uma string.' })
    desc?: string;

    @IsOptional()
    @IsString({ message: 'A classificação do filme deve ser uma string.' })
    classif: string;

    @IsOptional()
    @IsInt({ message: 'O ano do filme deve ser um número inteiro.' })
    ano?: number;
}
