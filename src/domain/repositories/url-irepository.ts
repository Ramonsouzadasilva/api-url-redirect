import { UrlEntity } from '../entities/url-entity';

export interface IUrlRepository {
  create(url: UrlEntity): Promise<UrlEntity>;
  findByShortCode(shortCode: string): Promise<UrlEntity | null>;
  findById(id: string): Promise<UrlEntity | null>;
  update(url: UrlEntity): Promise<UrlEntity>;
  delete(id: string): Promise<void>;
  findAll(): Promise<UrlEntity[]>;
}
