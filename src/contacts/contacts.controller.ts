import { Controller, Get, Post, Body } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactCard, MapLocation } from './contact.entity';

@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Get('cards')
  findAllCards() {
    return this.contactsService.findAllCards();
  }

  @Post('cards/bulk')
  saveAllCards(@Body() cards: ContactCard[]) {
    return this.contactsService.saveAllCards(cards);
  }

  @Get('locations')
  findAllLocations() {
    return this.contactsService.findAllLocations();
  }

  @Post('locations/bulk')
  saveAllLocations(@Body() locations: MapLocation[]) {
    return this.contactsService.saveAllLocations(locations);
  }
}
