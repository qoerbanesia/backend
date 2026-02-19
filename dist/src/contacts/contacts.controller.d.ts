import { ContactsService } from './contacts.service';
import { ContactCard, MapLocation } from './contact.entity';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    findAllCards(): Promise<ContactCard[]>;
    findOneCard(id: string): Promise<ContactCard | null>;
    createCard(card: Partial<ContactCard>): Promise<ContactCard>;
    updateCard(id: string, card: Partial<ContactCard>): Promise<ContactCard | null>;
    removeCard(id: string): Promise<void>;
    saveAllCards(cards: ContactCard[]): Promise<void>;
    findAllLocations(): Promise<MapLocation[]>;
    findOneLocation(id: string): Promise<MapLocation | null>;
    createLocation(location: Partial<MapLocation>): Promise<MapLocation>;
    updateLocation(id: string, location: Partial<MapLocation>): Promise<MapLocation | null>;
    removeLocation(id: string): Promise<void>;
    saveAllLocations(locations: MapLocation[]): Promise<void>;
}
