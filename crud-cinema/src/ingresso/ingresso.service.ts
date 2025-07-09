import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { UpdateIngressoDto } from './dto/update-ingresso.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Ingresso } from '@prisma/client'; // Ajuste conforme o tipo real exportado pelo Prisma

@Injectable()
export class IngressoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createIngressoDto: CreateIngressoDto): Promise<Ingresso> {
    return this.prisma.ingresso.create({
      data: createIngressoDto,
    });
  }

  async findAll(): Promise<Ingresso[]> {
    return this.prisma.ingresso.findMany();
  }

  async findOne(id: number): Promise<Ingresso | null> {
    const ingresso = await this.prisma.ingresso.findUnique({
      where: { id },
    });
    if (!ingresso) {
      throw new NotFoundException(`Ingresso com ID ${id} não encontrado.`);
    }
    return ingresso;
  }

  async update(id: number, updateIngressoDto: UpdateIngressoDto): Promise<Ingresso> {
    const ingressoExists = await this.prisma.ingresso.findUnique({ where: { id } });
    if (!ingressoExists) {
      throw new NotFoundException(`Ingresso com ID ${id} não encontrado para atualização.`);
    }

    return this.prisma.ingresso.update({
      where: { id },
      data: updateIngressoDto,
    });
  }

  async remove(id: number): Promise<Ingresso> {
    const ingressoExists = await this.prisma.ingresso.findUnique({ where: { id } });
    if (!ingressoExists) {
      throw new NotFoundException(`Ingresso com ID ${id} não encontrado para remoção.`);
    }
    return this.prisma.ingresso.delete({
      where: { id },
    });
  }
}