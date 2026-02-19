import { ArticlesService } from './articles.service';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    findAll(admin?: string): Promise<import("./article.entity").Article[]>;
    findOne(id: string, admin?: string): Promise<import("./article.entity").Article>;
    create(createArticleDto: CreateArticleDto): Promise<import("./article.entity").Article>;
    update(id: string, updateArticleDto: UpdateArticleDto): Promise<import("./article.entity").Article>;
    remove(id: string): Promise<void>;
}
