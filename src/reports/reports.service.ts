import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../transactions/transaction.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
  ) {}

  async getOverviewStats() {
    const transactions = await this.transactionsRepository.find();
    
    const totalRevenue = transactions.reduce((acc, trx) => acc + Number(trx.amount), 0);
    const totalOrders = transactions.length;
    const avgTransaction = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // For now, we use some mock growth data as we don't have historical snapshots yet
    return [
      { label: 'Total Pendapatan', value: totalRevenue, growth: 12.5, trend: 'up' },
      { label: 'Total Pesanan', value: totalOrders, growth: 8.2, trend: 'up' },
      { label: 'Rata-rata Transaksi', value: avgTransaction, growth: -2.4, trend: 'down' },
      { label: 'Pertumbuhan Pelanggan', value: 85, growth: 15.0, trend: 'up' },
    ];
  }

  async getMonthlyData() {
    // Highly simplified for now, as we only have current data
    // In a real app, this would be a group-by query or similar
    return [
      { month: 'Jan', revenue: 150, orders: 40 },
      { month: 'Feb', revenue: 230, orders: 55 },
      { month: 'Mar', revenue: 180, orders: 45 },
      { month: 'Apr', revenue: 290, orders: 70 },
      { month: 'Mei', revenue: 350, orders: 85 },
      { month: 'Jun', revenue: 420, orders: 110 },
    ];
  }
}
