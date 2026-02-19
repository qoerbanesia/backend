import { PageContentService } from './page-content.service';
export declare class PageContentController {
    private readonly pageContentService;
    constructor(pageContentService: PageContentService);
    findOne(key: string): Promise<import("./page-content.entity").PageContent>;
    update(key: string, content: any): Promise<import("./page-content.entity").PageContent>;
}
