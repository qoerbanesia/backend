import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    getStats(): Promise<{
        label: string;
        value: number;
        growth: number;
        trend: string;
    }[]>;
    getMonthly(): Promise<{
        month: string;
        revenue: number;
        orders: number;
    }[]>;
}
