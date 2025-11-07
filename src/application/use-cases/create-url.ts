import { IUrlRepository } from '@/src/domain/repositories/url-irepository';
import { Injectable, ConflictException } from '@nestjs/common';
import * as crypto from 'crypto';
import { CreateUrlDto } from '../dtos/create-url-dto';
import { UrlEntity } from '@/src/domain/entities/url-entity';

@Injectable()
export class CreateUrlUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(dto: CreateUrlDto): Promise<UrlEntity> {
    const shortCode = dto.customShortCode || this.generateShortCode();

    // Verifica se o código já existe
    const existing = await this.urlRepository.findByShortCode(shortCode);
    if (existing) {
      throw new ConflictException('Short code já está em uso');
    }

    const expiresAt = dto.expiresInDays
      ? new Date(Date.now() + dto.expiresInDays * 24 * 60 * 60 * 1000)
      : null;

    const url = new UrlEntity(
      crypto.randomUUID(),
      dto.originalUrl,
      shortCode,
      0,
      expiresAt,
      new Date(),
      new Date(),
    );

    return this.urlRepository.create(url);
  }

  private generateShortCode(): string {
    return crypto.randomBytes(4).toString('base64url').substring(0, 6);
  }
}
