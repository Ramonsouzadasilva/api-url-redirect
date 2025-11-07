import { IUrlRepository } from '@/src/domain/repositories/url-irepository';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class DeleteUrlUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(id: string): Promise<void> {
    const url = await this.urlRepository.findById(id);

    if (!url) {
      throw new NotFoundException('URL não encontrada');
    }

    await this.urlRepository.delete(id);
  }
}
