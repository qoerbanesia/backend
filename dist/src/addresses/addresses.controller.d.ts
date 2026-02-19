import { AddressesService } from './addresses.service';
import { Address } from './address.entity';
export declare class AddressesController {
    private readonly addressesService;
    constructor(addressesService: AddressesService);
    search(q: string): Promise<any>;
    reverse(lat: string, lon: string): Promise<any>;
    routing(start: string, end: string, alternatives: string): Promise<any>;
    trip(coords: string): Promise<any>;
    findByUserId(userId: string): Promise<Address[]>;
    findAll(req: any): Promise<Address[]>;
    findOne(id: string, req: any): Promise<Address>;
    create(data: Partial<Address>, req: any): Promise<Address>;
    update(id: string, data: Partial<Address>, req: any): Promise<Address>;
    delete(id: string, req: any): Promise<{
        message: string;
    }>;
    setPrimary(id: string, req: any): Promise<Address>;
}
