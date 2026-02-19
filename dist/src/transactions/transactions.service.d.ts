import { Repository } from 'typeorm';
import { Transaction } from './transaction.entity';
export declare class TransactionsService {
    private transactionsRepository;
    constructor(transactionsRepository: Repository<Transaction>);
    findAll(): Promise<Transaction[]>;
    findOne(id: number): Promise<Transaction | null>;
    create(transaction: Partial<Transaction>): Promise<Transaction>;
    remove(id: number): Promise<void>;
}
