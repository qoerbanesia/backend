import { Repository } from 'typeorm';
import { Address } from './address.entity';
export declare class AddressesService {
    private addressRepository;
    constructor(addressRepository: Repository<Address>);
    findAll(userId: number): Promise<Address[]>;
    findOne(id: number, userId: number): Promise<Address>;
    create(userId: number, data: Partial<Address>): Promise<Address>;
    update(id: number, userId: number, data: Partial<Address>): Promise<Address>;
    delete(id: number, userId: number): Promise<void>;
    setPrimary(id: number, userId: number): Promise<Address>;
    searchAddress(query: string): Promise<any>;
    reverseGeocode(lat: string, lon: string): Promise<any>;
    getRouting(start: string, end: string, alternatives?: boolean): Promise<any>;
    getTrip(coords: string): Promise<any>;
}
