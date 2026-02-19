import { Repository } from 'typeorm';
import { Article } from './article.entity';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
export declare class ArticlesService {
    private articlesRepository;
    constructor(articlesRepository: Repository<Article>);
    findAll(isAdmin?: boolean): Promise<Article[]>;
    findOne(id: number, isAdmin?: boolean): Promise<Article>;
    create(createArticleDto: CreateArticleDto): Promise<Article>;
    update(id: number, updateArticleDto: UpdateArticleDto): Promise<Article>;
    remove(id: number): Promise<void>;
}
