import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe, // For validating that the ID is a number
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { IngressoService } from './ingresso.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { UpdateIngressoDto } from './dto/update-ingresso.dto';
import { PrismaClient } from '@prisma/client';
import { Request, Response } from 'express';
const prisma = new PrismaClient();

export const getSessoes = async (req: Request, res: Response) => {
  try {
    const sessoes = await prisma.sessao.findMany({
      select: {
        filmeNome: true,
        salaNum: true,
      },
    });
    res.json(sessoes);
  } catch (error) {
    console.error("Erro ao buscar sessões:", error);
    res.status(500).json({ message: "Erro interno do servidor ao buscar sessões." });
  }
};

@Controller('ingresso')
export class IngressoController {
  constructor(private readonly ingressoService: IngressoService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createIngressoDto: CreateIngressoDto) {
    return this.ingressoService.create(createIngressoDto);
  }

  @Get()
  findAll(){ 
    return this.ingressoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ingressoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateIngressoDto: UpdateIngressoDto) {
    return this.ingressoService.update(+id, updateIngressoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ingressoService.remove(+id);
  }
}