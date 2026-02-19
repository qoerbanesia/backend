import { BannersService } from './banners.service';
import { Banner } from './banner.entity';
export declare class BannersController {
    private readonly bannersService;
    constructor(bannersService: BannersService);
    findAll(): Promise<Banner[]>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
    create(banner: Partial<Banner>): Promise<Banner>;
    update(id: string, banner: Partial<Banner>): Promise<Banner | null>;
}
