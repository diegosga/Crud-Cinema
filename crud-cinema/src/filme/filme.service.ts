import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Filme } from '@prisma/client';// Adjust based on the actual type exported by Prisma
@Injectable()
export class FilmeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createFilmeDto: CreateFilmeDto): Promise<Filme> {
    return this.prisma.filme.create({
      data : createFilmeDto
    });
  }

  async findAll(): Promise<Filme[]> {
    return this.prisma.filme.findMany();
  }

  async findOne(id: number): Promise<Filme | null> {
    const filme = await this.prisma.filme.findUnique({
      where: { id },
    });
    if (!filme) {
      throw new NotFoundException(`Filme com ID ${id} não encontrado.`);
    }
    return filme;
  }

  async update(id: number, updateFilmeDto: UpdateFilmeDto): Promise<Filme> {
    const filmeExists = await this.prisma.filme.findUnique({ where: { id } });
    if (!filmeExists) {
      throw new NotFoundException(`Filme com ID ${id} não encontrado para atualização.`);
    }

    return this.prisma.filme.update({
      where: { id },
      data: updateFilmeDto,
    });
  }

  async remove(id: number): Promise<Filme> {
    console.log("Serviço remove recebendo ID:", id);
    const filmeExists = await this.prisma.filme.findUnique({ where: { id } });
    if (!filmeExists) {
      throw new NotFoundException(`Filme com ID ${id} não encontrado para remoção.`);
    }
  
    return this.prisma.filme.delete({
      where: { id },
    });
  }

}
