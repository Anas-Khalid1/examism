export interface RevenueTransaction {
  date: string;
  description: string;
  id: string;
  revenue: string;
}

export interface ProfitTransaction {
  date: string;
  description: string;
  id: string;
  amount: string;
  profit: string;
}

export interface ExpenseTransaction {
  date: string;
  description: string;
  id: string;
  amount: string;
  expense: string;
}

export interface TransitTransfer {
  date: string;
  recipient: string;
  amount: string;
  status: 'Initiated' | 'Processing' | 'Completed';
  expectedDate: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: string;
  type: 'credit' | 'debit';
  status: 'pending' | 'completed' | 'failed';
}
