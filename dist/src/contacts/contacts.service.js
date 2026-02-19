"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const contact_entity_1 = require("./contact.entity");
let ContactsService = class ContactsService {
    cardsRepository;
    locationsRepository;
    constructor(cardsRepository, locationsRepository) {
        this.cardsRepository = cardsRepository;
        this.locationsRepository = locationsRepository;
    }
    findAllCards() {
        return this.cardsRepository.find();
    }
    findOneCard(id) {
        return this.cardsRepository.findOneBy({ id });
    }
    async createCard(card) {
        try {
            console.log('[ContactsService] Creating new card', card);
            const newCard = this.cardsRepository.create(card);
            return this.cardsRepository.save(newCard);
        }
        catch (error) {
            console.error('[ContactsService] Error creating card:', error);
            throw error;
        }
    }
    async updateCard(id, card) {
        try {
            console.log(`[ContactsService] Updating card ${id}`, card);
            const { id: _, ...updateData } = card;
            await this.cardsRepository.update(id, updateData);
            return this.cardsRepository.findOneBy({ id });
        }
        catch (error) {
            console.error(`[ContactsService] Error updating card ${id}:`, error);
            throw error;
        }
    }
    async removeCard(id) {
        await this.cardsRepository.delete(id);
    }
    async saveAllCards(cards) {
        try {
            console.log(`[ContactsService] Bulk saving ${cards.length} cards`);
            for (const card of cards) {
                if (card.id) {
                    const { id: _, ...updateData } = card;
                    await this.cardsRepository.update(card.id, updateData);
                }
                else {
                    const newCard = this.cardsRepository.create(card);
                    await this.cardsRepository.save(newCard);
                }
            }
        }
        catch (error) {
            console.error('[ContactsService] Error in saveAllCards:', error);
            throw error;
        }
    }
    findAllLocations() {
        return this.locationsRepository.find();
    }
    findOneLocation(id) {
        return this.locationsRepository.findOneBy({ id });
    }
    async createLocation(location) {
        const newLocation = this.locationsRepository.create(location);
        return this.locationsRepository.save(newLocation);
    }
    async updateLocation(id, location) {
        try {
            console.log(`[ContactsService] Updating location ${id}`, location);
            const { id: _, ...updateData } = location;
            await this.locationsRepository.update(id, updateData);
            return this.locationsRepository.findOneBy({ id });
        }
        catch (error) {
            console.error(`[ContactsService] Error updating location ${id}:`, error);
            throw error;
        }
    }
    async removeLocation(id) {
        await this.locationsRepository.delete(id);
    }
    async saveAllLocations(locations) {
        try {
            console.log(`[ContactsService] Bulk saving ${locations.length} locations`);
            for (const loc of locations) {
                if (loc.id) {
                    const { id: _, ...updateData } = loc;
                    await this.locationsRepository.update(loc.id, updateData);
                }
                else {
                    const newLoc = this.locationsRepository.create(loc);
                    await this.locationsRepository.save(newLoc);
                }
            }
        }
        catch (error) {
            console.error('[ContactsService] Error in saveAllLocations:', error);
            throw error;
        }
    }
};
exports.ContactsService = ContactsService;
exports.ContactsService = ContactsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(contact_entity_1.ContactCard)),
    __param(1, (0, typeorm_1.InjectRepository)(contact_entity_1.MapLocation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ContactsService);
//# sourceMappingURL=contacts.service.js.map