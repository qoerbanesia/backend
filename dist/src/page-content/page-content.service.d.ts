import { Repository } from 'typeorm';
import { PageContent } from './page-content.entity';
export declare class PageContentService {
    private pageContentRepository;
    constructor(pageContentRepository: Repository<PageContent>);
    findOne(key: string): Promise<PageContent>;
    update(key: string, content: any): Promise<PageContent>;
}
