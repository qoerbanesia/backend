import { Repository } from 'typeorm';
import { Banner } from './banner.entity';
export declare class BannersService {
    private bannersRepository;
    constructor(bannersRepository: Repository<Banner>);
    findAll(): Promise<Banner[]>;
    findOne(id: number): Promise<Banner | null>;
    create(banner: Partial<Banner>): Promise<Banner>;
    update(id: number, banner: Partial<Banner>): Promise<Banner | null>;
    remove(id: number): Promise<void>;
    saveAll(banners: Banner[]): Promise<void>;
}
