import { TransactionsService } from './transactions.service';
import { Transaction } from './transaction.entity';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    findAll(): Promise<Transaction[]>;
    findOne(id: string): Promise<Transaction | null>;
    create(transaction: Partial<Transaction>): Promise<Transaction>;
    remove(id: string): Promise<void>;
}
