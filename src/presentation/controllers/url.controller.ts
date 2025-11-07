/* eslint-disable @typescript-eslint/unbound-method */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Res,
  HttpStatus,
  UsePipes,
} from '@nestjs/common';
import { Response } from 'express';

import { ZodValidationPipe } from '../pipes/zod-validation.pipe';
import {
  createUrlSchema,
  CreateUrlDto,
} from '@/src/application/dtos/create-url-dto';
import { UrlResponseDto } from '@/src/application/dtos/url-response-dto';
import { CreateUrlUseCase } from '@/src/application/use-cases/create-url';
import { DeleteUrlUseCase } from '@/src/application/use-cases/delete-url';
import { GetUrlStatsUseCase } from '@/src/application/use-cases/get-url-stats';
import { ListUrlsUseCase } from '@/src/application/use-cases/list-urls';
import { RedirectUrlUseCase } from '@/src/application/use-cases/redirect-url';

@Controller()
export class UrlController {
  constructor(
    private readonly createUrlUseCase: CreateUrlUseCase,
    private readonly redirectUrlUseCase: RedirectUrlUseCase,
    private readonly getUrlStatsUseCase: GetUrlStatsUseCase,
    private readonly listUrlsUseCase: ListUrlsUseCase,
    private readonly deleteUrlUseCase: DeleteUrlUseCase,
  ) {}

  @Post('urls')
  @UsePipes(new ZodValidationPipe(createUrlSchema))
  async create(@Body() dto: CreateUrlDto): Promise<UrlResponseDto> {
    const url = await this.createUrlUseCase.execute(dto);
    return this.toResponse(url);
  }

  @Get('urls')
  async list(): Promise<UrlResponseDto[]> {
    const urls = await this.listUrlsUseCase.execute();
    return urls.map(this.toResponse);
  }

  @Get('urls/:shortCode/stats')
  async getStats(
    @Param('shortCode') shortCode: string,
  ): Promise<UrlResponseDto> {
    const url = await this.getUrlStatsUseCase.execute(shortCode);
    return this.toResponse(url);
  }

  @Get(':shortCode')
  async redirect(@Param('shortCode') shortCode: string, @Res() res: Response) {
    const originalUrl = await this.redirectUrlUseCase.execute(shortCode);
    return res.redirect(HttpStatus.MOVED_PERMANENTLY, originalUrl);
  }

  @Delete('urls/:id')
  async delete(@Param('id') id: string): Promise<{ message: string }> {
    await this.deleteUrlUseCase.execute(id);
    return { message: 'URL deletada com sucesso' };
  }

  private toResponse(url: any): UrlResponseDto {
    return {
      id: url.id,
      originalUrl: url.originalUrl,
      shortUrl: `${process.env.BASE_URL || 'http://localhost:3000'}/${url.shortCode}`,
      shortCode: url.shortCode,
      clicks: url.clicks,
      expiresAt: url.expiresAt,
      createdAt: url.createdAt,
    };
  }
}
