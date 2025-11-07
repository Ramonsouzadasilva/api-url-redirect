/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/require-await */
import { UrlEntity } from '@/src/domain/entities/url-entity';
import { IUrlRepository } from '@/src/domain/repositories/url-irepository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ListUrlsUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(): Promise<UrlEntity[]> {
    return this.urlRepository.findAll();
  }
}
