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
exports.AddressesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const address_entity_1 = require("./address.entity");
let AddressesService = class AddressesService {
    addressRepository;
    constructor(addressRepository) {
        this.addressRepository = addressRepository;
    }
    async findAll(userId) {
        return this.addressRepository.find({
            where: { userId },
            order: { isPrimary: 'DESC', createdAt: 'DESC' },
        });
    }
    async findOne(id, userId) {
        const address = await this.addressRepository.findOne({
            where: { id, userId },
        });
        if (!address) {
            throw new common_1.NotFoundException('Alamat tidak ditemukan');
        }
        return address;
    }
    async create(userId, data) {
        if (data.isPrimary) {
            await this.addressRepository.update({ userId, isPrimary: true }, { isPrimary: false });
        }
        const address = this.addressRepository.create({
            ...data,
            userId,
        });
        return this.addressRepository.save(address);
    }
    async update(id, userId, data) {
        const address = await this.findOne(id, userId);
        if (data.isPrimary && !address.isPrimary) {
            await this.addressRepository.update({ userId, isPrimary: true }, { isPrimary: false });
        }
        Object.assign(address, data);
        return this.addressRepository.save(address);
    }
    async delete(id, userId) {
        const address = await this.findOne(id, userId);
        if (address.isPrimary) {
            const otherAddresses = await this.addressRepository.count({
                where: { userId },
            });
            if (otherAddresses > 1) {
                throw new common_1.BadRequestException('Tidak dapat menghapus alamat utama. Silakan tetapkan alamat lain sebagai alamat utama terlebih dahulu.');
            }
        }
        await this.addressRepository.remove(address);
    }
    async setPrimary(id, userId) {
        const address = await this.findOne(id, userId);
        await this.addressRepository.update({ userId, isPrimary: true }, { isPrimary: false });
        address.isPrimary = true;
        return this.addressRepository.save(address);
    }
    async searchAddress(query) {
        if (!query)
            return [];
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=id&addressdetails=1&limit=5`, {
                headers: {
                    'User-Agent': 'Qoerbanesia/1.0 (contact@qoerbanesia.com)',
                },
            });
            if (!response.ok) {
                console.error(`Nominatim search error: ${response.status}`);
                return [];
            }
            return response.json();
        }
        catch (error) {
            console.error('Nominatim search exception:', error);
            return [];
        }
    }
    async reverseGeocode(lat, lon) {
        if (!lat || !lon)
            return { error: 'Invalid coordinates' };
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`, {
                headers: {
                    'User-Agent': 'Qoerbanesia/1.0 (contact@qoerbanesia.com)',
                },
            });
            if (!response.ok) {
                console.error(`Nominatim reverse error: ${response.status}`);
                return { error: 'Service unavailable' };
            }
            return response.json();
        }
        catch (error) {
            console.error('Nominatim reverse exception:', error);
            return { error: 'Service exception' };
        }
    }
    async getRouting(start, end, alternatives = false) {
        if (!start || !end)
            return { error: 'Invalid coordinates' };
        try {
            const response = await fetch(`http://router.project-osrm.org/route/v1/driving/${start};${end}?overview=full&geometries=geojson&alternatives=${alternatives}&steps=true`, {
                headers: {
                    'User-Agent': 'Qoerbanesia/1.0 (contact@qoerbanesia.com)',
                },
            });
            if (!response.ok) {
                console.error(`OSRM routing error: ${response.status}`);
                return { error: 'Service unavailable' };
            }
            return response.json();
        }
        catch (error) {
            console.error('OSRM routing exception:', error);
            return { error: 'Service exception' };
        }
    }
    async getTrip(coords) {
        if (!coords)
            return { error: 'Invalid coordinates' };
        try {
            const response = await fetch(`http://router.project-osrm.org/trip/v1/driving/${coords}?overview=full&geometries=geojson&source=first&destination=any&steps=true`, {
                headers: {
                    'User-Agent': 'Qoerbanesia/1.0 (contact@qoerbanesia.com)',
                },
            });
            if (!response.ok) {
                console.error(`OSRM trip error: ${response.status}`);
                return { error: 'Service unavailable' };
            }
            return response.json();
        }
        catch (error) {
            console.error('OSRM trip exception:', error);
            return { error: 'Service exception' };
        }
    }
};
exports.AddressesService = AddressesService;
exports.AddressesService = AddressesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(address_entity_1.Address)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AddressesService);
//# sourceMappingURL=addresses.service.js.map