import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Sessao } from '@prisma/client'; // Ajuste conforme o tipo real exportado pelo Prisma

@Injectable()
export class SessaoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSessaoDto: CreateSessaoDto): Promise<Sessao> {
    return this.prisma.sessao.create({
      data: {
        ...createSessaoDto,
      },
    });
  }

  async findAll(): Promise<Sessao[]> {
    return this.prisma.sessao.findMany({
    
  },);
  }

  async findOne(id: number): Promise<Sessao | null> {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id }
    });
    if (!sessao) {
      throw new NotFoundException(`Sessão com ID ${id} não encontrada.`);
    }
    return sessao;
  }

  async update(id: number, updateSessaoDto: UpdateSessaoDto): Promise<Sessao> {
    const sessaoExists = await this.prisma.sessao.findUnique({ where: { id } });
    if (!sessaoExists) {
      throw new NotFoundException(`Sessão com ID ${id} não encontrada para atualização.`);
    }

    // Se dataHora estiver presente no DTO, converte para Date
    const dataToUpdate: any = { ...updateSessaoDto };
    if (updateSessaoDto.dataHora) {
      dataToUpdate.dataHora = new Date(updateSessaoDto.dataHora);
    }

    return this.prisma.sessao.update({
      where: { id },
      data: dataToUpdate,
    });
  }

  async remove(id: number): Promise<Sessao> {
    const sessaoExists = await this.prisma.sessao.findUnique({ where: { id } });
    if (!sessaoExists) {
      throw new NotFoundException(`Sessão com ID ${id} não encontrada para remoção.`);
    }
    return this.prisma.sessao.delete({
      where: { id },
    });
  }
}