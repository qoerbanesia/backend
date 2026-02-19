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
exports.PageContentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const page_content_entity_1 = require("./page-content.entity");
let PageContentService = class PageContentService {
    pageContentRepository;
    constructor(pageContentRepository) {
        this.pageContentRepository = pageContentRepository;
    }
    async findOne(key) {
        const content = await this.pageContentRepository.findOne({ where: { key } });
        if (!content) {
            throw new common_1.NotFoundException(`Page content for key "${key}" not found`);
        }
        return content;
    }
    async update(key, content) {
        let pageContent = await this.pageContentRepository.findOne({ where: { key } });
        if (pageContent) {
            pageContent.content = content;
        }
        else {
            pageContent = this.pageContentRepository.create({ key, content });
        }
        return this.pageContentRepository.save(pageContent);
    }
};
exports.PageContentService = PageContentService;
exports.PageContentService = PageContentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(page_content_entity_1.PageContent)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PageContentService);
//# sourceMappingURL=page-content.service.js.map