import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { FilmeModule } from 'src/filme/filme.module';
import { IngressoModule } from 'src/ingresso/ingresso.module';
import { SessaoModule } from 'src/sessao/sessao.module';
import { SalaModule } from 'src/sala/sala.module';


@Module({
  imports: [PrismaModule,
    FilmeModule,
    IngressoModule,
    SessaoModule,
    SalaModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
