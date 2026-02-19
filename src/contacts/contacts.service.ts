import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactCard, MapLocation } from './contact.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(ContactCard)
    private cardsRepository: Repository<ContactCard>,
    @InjectRepository(MapLocation)
    private locationsRepository: Repository<MapLocation>,
  ) {}

  findAllCards(): Promise<ContactCard[]> {
    return this.cardsRepository.find();
  }

  async saveAllCards(cards: ContactCard[]): Promise<void> {
    await this.cardsRepository.clear();
    await this.cardsRepository.save(cards);
  }

  findAllLocations(): Promise<MapLocation[]> {
    return this.locationsRepository.find();
  }

  async saveAllLocations(locations: MapLocation[]): Promise<void> {
    await this.locationsRepository.clear();
    await this.locationsRepository.save(locations);
  }
}
