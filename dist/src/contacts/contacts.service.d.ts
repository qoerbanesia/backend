import { Repository } from 'typeorm';
import { ContactCard, MapLocation } from './contact.entity';
export declare class ContactsService {
    private cardsRepository;
    private locationsRepository;
    constructor(cardsRepository: Repository<ContactCard>, locationsRepository: Repository<MapLocation>);
    findAllCards(): Promise<ContactCard[]>;
    findOneCard(id: number): Promise<ContactCard | null>;
    createCard(card: Partial<ContactCard>): Promise<ContactCard>;
    updateCard(id: number, card: Partial<ContactCard>): Promise<ContactCard | null>;
    removeCard(id: number): Promise<void>;
    saveAllCards(cards: ContactCard[]): Promise<void>;
    findAllLocations(): Promise<MapLocation[]>;
    findOneLocation(id: number): Promise<MapLocation | null>;
    createLocation(location: Partial<MapLocation>): Promise<MapLocation>;
    updateLocation(id: number, location: Partial<MapLocation>): Promise<MapLocation | null>;
    removeLocation(id: number): Promise<void>;
    saveAllLocations(locations: MapLocation[]): Promise<void>;
}
