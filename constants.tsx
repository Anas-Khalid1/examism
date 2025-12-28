import React from 'react';
import { 
  CreditCard, 
  TrendingUp, 
  Wallet, 
  PieChart, 
  DollarSign, 
  Banknote,
  Building2,
  Users
} from 'lucide-react';

export const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6'
};

export const MOCK_CHART_DATA = [
  { name: 'Jan', revenue: 4000, profit: 2400 },
  { name: 'Feb', revenue: 3000, profit: 1398 },
  { name: 'Mar', revenue: 2000, profit: 9800 },
  { name: 'Apr', revenue: 2780, profit: 3908 },
  { name: 'May', revenue: 1890, profit: 4800 },
  { name: 'Jun', revenue: 2390, profit: 3800 },
];

export const MOCK_REVENUE_HISTORY_DATA = [
  { name: '01 Jan', value: 950000 },
  { name: '05 Jan', value: 880000 },
  { name: '10 Jan', value: 720000 },
  { name: '15 Jan', value: 980000 },
  { name: '20 Jan', value: 850000 },
  { name: '25 Jan', value: 1050000 },
  { name: '29 Jan', value: 920000 },
];

export const MOCK_PROFIT_HISTORY_DATA = [
  { name: '01 Jan', value: 800000 },
  { name: '05 Jan', value: 750000 },
  { name: '10 Jan', value: 650000 },
  { name: '15 Jan', value: 820000 },
  { name: '20 Jan', value: 700000 },
  { name: '25 Jan', value: 900000 },
  { name: '29 Jan', value: 780000 },
];

export const MOCK_EXPENSE_HISTORY_DATA = [
  { name: '01 Jan', value: 300000 },
  { name: '05 Jan', value: 450000 },
  { name: '10 Jan', value: 350000 },
  { name: '15 Jan', value: 520000 },
  { name: '20 Jan', value: 400000 },
  { name: '25 Jan', value: 600000 },
  { name: '29 Jan', value: 480000 },
];

export const MOCK_PERFORMANCE_DATA = [
  { name: 'Jan', value: 2100 },
  { name: 'Feb', value: 3200 },
  { name: 'Mar', value: 1800 },
  { name: 'Apr', value: 2400 },
  { name: 'May', value: 2100 },
  { name: 'Jun', value: 1500 },
  { name: 'Jul', value: 0 },
  { name: 'Aug', value: 0 },
  { name: 'Sep', value: 0 },
  { name: 'Oct', value: 0 },
  { name: 'Nov', value: 0 },
  { name: 'Dec', value: 0 },
];

export const MOCK_REVENUE_TRANSACTIONS = Array(11).fill(null).map((_, i) => ({
  date: 'Oct 24, 2025',
  description: 'Bulk Voucher Sale - Oral',
  id: 'TRX-91872',
  amount: 'Rs. 200,000',
  revenue: 'Rs. 200,000'
}));

export const MOCK_TRANSACTIONS = Array(11).fill(null).map((_, i) => ({
  date: 'Oct 24, 2025',
  description: 'Bulk Voucher Sale - Oral',
  id: 'TRX-91872',
  amount: 'Rs. 200,000',
  profit: 'Rs. 20,000'
}));

export const MOCK_EXPENSE_TRANSACTIONS = Array(11).fill(null).map((_, i) => ({
  date: 'Oct 24, 2025',
  description: i === 0 ? 'Commission Payout' : 'Office Grocery',
  id: 'TRX-91872',
  amount: 'Rs. 200,000',
  expense: 'Rs. 20,000'
}));

export const MOCK_TRANSIT_TRANSFERS = Array(11).fill(null).map((_, i) => ({
  date: 'Oct 24, 2025',
  recipient: 'Bulk Voucher Sale - Oral',
  amount: i === 0 ? '$ 400.00' : 'TRX-91872',
  status: i === 0 ? 'Initiated' : 'Processing',
  expectedDate: 'Oct 27, 2025'
}));

export const MOCK_VOUCHERS_INVENTORY = Array(11).fill(null).map((_, i) => ({
  name: i === 1 ? 'DuoLingo Vouchers' : 'Pearson PTE Vouchers',
  quantity: i === 1 ? '0' : '2,313',
  unitCost: 'Rs. 16,000',
  totalValue: i === 1 ? 'Rs. 0' : 'Rs. 576,000',
  status: i === 1 ? 'Out of Stock' : 'Available'
}));

export const MOCK_LOAN_FUNDS = [
  { date: 'Jan 15, 2023', id: 'LN-001-A', amount: '+$80,000' },
  { date: 'Jun 20, 2023', id: 'LN-001-B', amount: '+$120,000' },
];

export const MOCK_LOAN_REPAYMENTS = [
  { date: 'Nov 15, 2023', status: 'UPCOMING', amount: '-$5,000' },
  { date: 'Dec 15, 2023', status: 'SCHEDULED', amount: '-$5,000' },
  { date: 'Jan 15, 2024', status: 'SCHEDULED', amount: '-$5,000' },
  { date: 'Feb 15, 2024', status: 'SCHEDULED', amount: '-$5,000' },
];

export const MOCK_ORDERS = Array(11).fill(null).map((_, i) => ({
  id: `#456788`,
  date: 'Dec 13, 2025',
  item: '25x PTE Academic',
  amount: 'Rs. 200,000',
  status: 'Completed'
}));

export const MOCK_AGENTS = [
  { id: 1, name: 'Bright Path Education', vouchers: 256, revenue: 'Rs. 5,500,378', profit: 'Rs. 200,000', growth: '2.5%', isGrowthPositive: true, tickets: 5, solved: 3 },
  { id: 2, name: 'Visa Fast Track', vouchers: 424, revenue: 'Rs. 7,62,323', profit: 'Rs. 350,000', growth: '2.5%', isGrowthPositive: false, tickets: 5, solved: 3 },
  { id: 3, name: 'Global Institute', vouchers: 124, revenue: 'Rs. 5,500,378', profit: 'Rs. 456,000', growth: '2.5%', isGrowthPositive: true, tickets: 5, solved: 3 },
  { id: 4, name: 'ORAL Institute', vouchers: 256, revenue: 'Rs. 5,500,378', profit: 'Rs. 200,000', growth: '2.5%', isGrowthPositive: true, tickets: 5, solved: 3 },
  { id: 5, name: 'Visa Fast Track', vouchers: 424, revenue: 'Rs. 7,62,323', profit: 'Rs. 350,000', growth: '2.5%', isGrowthPositive: false, tickets: 5, solved: 3 },
];
