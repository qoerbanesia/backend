import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageContent } from './page-content.entity';

@Injectable()
export class PageContentService {
  constructor(
    @InjectRepository(PageContent)
    private pageContentRepository: Repository<PageContent>,
  ) {}

  async findOne(key: string): Promise<PageContent> {
    const content = await this.pageContentRepository.findOne({ where: { key } });
    if (!content) {
      throw new NotFoundException(`Page content for key "${key}" not found`);
    }
    return content;
  }

  async update(key: string, content: any): Promise<PageContent> {
    let pageContent = await this.pageContentRepository.findOne({ where: { key } });
    
    if (pageContent) {
      pageContent.content = content;
    } else {
      pageContent = this.pageContentRepository.create({ key, content });
    }
    
    return this.pageContentRepository.save(pageContent);
  }
}
