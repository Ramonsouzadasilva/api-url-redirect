/* eslint-disable @typescript-eslint/no-unsafe-return */
import { IUrlRepository } from '@/src/domain/repositories/url-irepository';
import { Injectable, NotFoundException, GoneException } from '@nestjs/common';

@Injectable()
export class RedirectUrlUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(shortCode: string): Promise<string> {
    const url = await this.urlRepository.findByShortCode(shortCode);

    if (!url) {
      throw new NotFoundException('URL não encontrada');
    }

    if (url.isExpired) {
      throw new GoneException('URL expirada');
    }

    const updatedUrl = url.incrementClicks();
    await this.urlRepository.update(updatedUrl);

    return url.originalUrl;
  }
}
