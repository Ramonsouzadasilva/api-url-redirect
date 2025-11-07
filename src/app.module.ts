import { Module } from '@nestjs/common';
import { UrlModule } from './url.module';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './presentation/filters/http-exception.filter';

@Module({
  imports: [UrlModule],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
