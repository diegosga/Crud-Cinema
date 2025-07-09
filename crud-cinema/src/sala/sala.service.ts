import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { PrismaService } from '../prisma/prisma.service';
import { sala } from '@prisma/client';// Adjust based on the actual type exported by Prisma

@Injectable()
export class SalaService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSalaDto: CreateSalaDto): Promise<sala> {
    return this.prisma.sala.create({
      data: createSalaDto
    });
  }

  async findAll(): Promise<sala[]> {
    return this.prisma.sala.findMany();
  }

  async findOne(id: number): Promise<sala | null> {
    const sala = await this.prisma.sala.findUnique({
      where: { id },
    });
    if (!sala) {
      throw new NotFoundException(`Sala com ID ${id} não encontrada.`);
    }
    return sala;
  }

  async update(id: number, updateSalaDto: UpdateSalaDto): Promise<sala> {
    const salaExists = await this.prisma.sala.findUnique({ where: { id } });
    if (!salaExists) {
      throw new NotFoundException(`Sala com ID ${id} não encontrada para atualização.`);
    }

    return this.prisma.sala.update({
      where: { id },
      data: updateSalaDto,
    });
  }

  async remove(id: number): Promise<sala> {
    const salaExists = await this.prisma.sala.findUnique({ where: { id } });
    if (!salaExists) {
      throw new NotFoundException(`Sala com ID ${id} não encontrada para remoção.`);
    }
    return this.prisma.sala.delete({
      where: { id },
    });
  }
}