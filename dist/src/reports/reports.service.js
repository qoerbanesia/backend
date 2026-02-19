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
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("../transactions/transaction.entity");
let ReportsService = class ReportsService {
    transactionsRepository;
    constructor(transactionsRepository) {
        this.transactionsRepository = transactionsRepository;
    }
    async getOverviewStats() {
        const transactions = await this.transactionsRepository.find();
        const totalRevenue = transactions.reduce((acc, trx) => acc + Number(trx.amount), 0);
        const totalOrders = transactions.length;
        const avgTransaction = totalOrders > 0 ? totalRevenue / totalOrders : 0;
        return [
            { label: 'Total Pendapatan', value: totalRevenue, growth: 12.5, trend: 'up' },
            { label: 'Total Pesanan', value: totalOrders, growth: 8.2, trend: 'up' },
            { label: 'Rata-rata Transaksi', value: avgTransaction, growth: -2.4, trend: 'down' },
            { label: 'Pertumbuhan Pelanggan', value: 85, growth: 15.0, trend: 'up' },
        ];
    }
    async getMonthlyData() {
        return [
            { month: 'Jan', revenue: 150, orders: 40 },
            { month: 'Feb', revenue: 230, orders: 55 },
            { month: 'Mar', revenue: 180, orders: 45 },
            { month: 'Apr', revenue: 290, orders: 70 },
            { month: 'Mei', revenue: 350, orders: 85 },
            { month: 'Jun', revenue: 420, orders: 110 },
        ];
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ReportsService);
//# sourceMappingURL=reports.service.js.map