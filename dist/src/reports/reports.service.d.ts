import { Repository } from 'typeorm';
import { Transaction } from '../transactions/transaction.entity';
export declare class ReportsService {
    private transactionsRepository;
    constructor(transactionsRepository: Repository<Transaction>);
    getOverviewStats(): Promise<{
        label: string;
        value: number;
        growth: number;
        trend: string;
    }[]>;
    getMonthlyData(): Promise<{
        month: string;
        revenue: number;
        orders: number;
    }[]>;
}
