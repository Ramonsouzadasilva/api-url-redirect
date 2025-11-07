import { Module } from '@nestjs/common';
import { PrismaService } from './infrastructure/database/prisma.service';

import { UrlController } from './presentation/controllers/url.controller';
import { CreateUrlUseCase } from './application/use-cases/create-url';
import { PrismaUrlRepository } from './infrastructure/repositories/prisma-url-repository';
import { RedirectUrlUseCase } from './application/use-cases/redirect-url';
import { GetUrlStatsUseCase } from './application/use-cases/get-url-stats';
import { ListUrlsUseCase } from './application/use-cases/list-urls';
import { DeleteUrlUseCase } from './application/use-cases/delete-url';

@Module({
  controllers: [UrlController],
  providers: [
    PrismaService,
    {
      provide: 'IUrlRepository',
      useClass: PrismaUrlRepository,
    },
    {
      provide: CreateUrlUseCase,
      useFactory: (repo: PrismaUrlRepository) => new CreateUrlUseCase(repo),
      inject: ['IUrlRepository'],
    },
    {
      provide: RedirectUrlUseCase,
      useFactory: (repo: PrismaUrlRepository) => new RedirectUrlUseCase(repo),
      inject: ['IUrlRepository'],
    },
    {
      provide: GetUrlStatsUseCase,
      useFactory: (repo: PrismaUrlRepository) => new GetUrlStatsUseCase(repo),
      inject: ['IUrlRepository'],
    },
    {
      provide: ListUrlsUseCase,
      useFactory: (repo: PrismaUrlRepository) => new ListUrlsUseCase(repo),
      inject: ['IUrlRepository'],
    },
    {
      provide: DeleteUrlUseCase,
      useFactory: (repo: PrismaUrlRepository) => new DeleteUrlUseCase(repo),
      inject: ['IUrlRepository'],
    },
  ],
})
export class UrlModule {}
