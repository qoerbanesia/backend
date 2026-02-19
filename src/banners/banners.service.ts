import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Banner } from './banner.entity';

@Injectable()
export class BannersService {
  constructor(
    @InjectRepository(Banner)
    private bannersRepository: Repository<Banner>,
  ) {}

  findAll(): Promise<Banner[]> {
    return this.bannersRepository.find();
  }

  findOne(id: number): Promise<Banner | null> {
    return this.bannersRepository.findOneBy({ id });
  }

  async create(banner: Partial<Banner>): Promise<Banner> {
    const newBanner = this.bannersRepository.create(banner);
    return this.bannersRepository.save(newBanner);
  }

  async update(id: number, banner: Partial<Banner>): Promise<Banner | null> {
    await this.bannersRepository.update(id, banner);
    return this.bannersRepository.findOneBy({ id });
  }

  async remove(id: number): Promise<void> {
    await this.bannersRepository.delete(id);
  }

  async saveAll(banners: Banner[]): Promise<void> {
    await this.bannersRepository.clear();
    await this.bannersRepository.save(banners);
  }
}
