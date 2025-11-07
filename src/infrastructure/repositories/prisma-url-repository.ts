/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { IUrlRepository } from '@/src/domain/repositories/url-irepository';
import { UrlEntity } from '@/src/domain/entities/url-entity';

@Injectable()
export class PrismaUrlRepository implements IUrlRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(url: UrlEntity): Promise<UrlEntity> {
    const created = await this.prisma.url.create({
      data: {
        id: url.id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        clicks: url.clicks,
        expiresAt: url.expiresAt,
      },
    });

    return this.toDomain(created);
  }

  async findByShortCode(shortCode: string): Promise<UrlEntity | null> {
    const url = await this.prisma.url.findUnique({
      where: { shortCode },
    });

    return url ? this.toDomain(url) : null;
  }

  async findById(id: string): Promise<UrlEntity | null> {
    const url = await this.prisma.url.findUnique({
      where: { id },
    });

    return url ? this.toDomain(url) : null;
  }

  async update(url: UrlEntity): Promise<UrlEntity> {
    const updated = await this.prisma.url.update({
      where: { id: url.id },
      data: {
        clicks: url.clicks,
        updatedAt: url.updatedAt,
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.url.delete({
      where: { id },
    });
  }

  async findAll(): Promise<UrlEntity[]> {
    const urls = await this.prisma.url.findMany({
      orderBy: { createdAt: 'desc' },
    });

    // eslint-disable-next-line @typescript-eslint/unbound-method
    return urls.map(this.toDomain);
  }

  private toDomain(raw: any): UrlEntity {
    return new UrlEntity(
      raw.id,
      raw.originalUrl,
      raw.shortCode,
      raw.clicks,
      raw.expiresAt,
      raw.createdAt,
      raw.updatedAt,
    );
  }
}
