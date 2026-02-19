import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './article.entity';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private articlesRepository: Repository<Article>,
  ) {}

  async findAll(isAdmin: boolean = false): Promise<Article[]> {
    if (isAdmin) {
      return this.articlesRepository.find({
        order: { createdAt: 'DESC' },
      });
    }

    const now = new Date().toISOString();
    
    // Hardened SQLite boolean and date comparison
    const queryBuilder = this.articlesRepository.createQueryBuilder('article')
      .where('(article.isDraft = :falseVal OR article.isDraft IS NULL)', { falseVal: false });

    const query = queryBuilder
      .andWhere('(article.scheduledAt IS NULL OR article.scheduledAt <= :now)', { now })
      .orderBy('article.createdAt', 'DESC');

    return query.getMany();
  }

  async findOne(id: number, isAdmin: boolean = false): Promise<Article> {
    const query = this.articlesRepository.createQueryBuilder('article')
      .where('article.id = :id', { id });

    if (!isAdmin) {
      const now = new Date().toISOString();
      query.andWhere('article.isDraft = :isDraft', { isDraft: false })
           .andWhere('(article.scheduledAt IS NULL OR article.scheduledAt <= :now)', { now });
    }

    const article = await query.getOne();
    if (!article) {
      throw new NotFoundException(`Artikel dengan ID ${id} tidak ditemukan`);
    }
    return article;
  }

  async create(createArticleDto: CreateArticleDto): Promise<Article> {
    const article = this.articlesRepository.create(createArticleDto);
    return this.articlesRepository.save(article);
  }

  async update(id: number, updateArticleDto: UpdateArticleDto): Promise<Article> {
    const article = await this.findOne(id, true);
    const updatedArticle = Object.assign(article, updateArticleDto);
    return this.articlesRepository.save(updatedArticle);
  }

  async remove(id: number): Promise<void> {
    const article = await this.findOne(id, true);
    await this.articlesRepository.remove(article);
  }
}
