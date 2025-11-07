import { UrlEntity } from '@/src/domain/entities/url-entity';
import { IUrlRepository } from '@/src/domain/repositories/url-irepository';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GetUrlStatsUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(shortCode: string): Promise<UrlEntity> {
    const url = await this.urlRepository.findByShortCode(shortCode);

    if (!url) {
      throw new NotFoundException('URL não encontrada');
    }

    return url;
  }
}
