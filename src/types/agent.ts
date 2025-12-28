export interface AgentData {
  id: number;
  name: string;
  vouchers: number;
  revenue: string;
  profit: string;
  growth: string;
  isGrowthPositive: boolean;
  tickets: number;
  solved: number;
}

export interface AgentDetail {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  joinedDate: string;
  totalRevenue: number;
  totalProfit: number;
  vouchersSold: number;
  ticketsResolved: number;
  growthRate: number;
}
