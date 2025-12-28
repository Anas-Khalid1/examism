export interface VoucherInventory {
  name: string;
  quantity: string;
  unitCost: string;
  totalValue: string;
  status: 'Available' | 'Out of Stock' | 'Low Stock';
}

export interface TransitAmount {
  id: string;
  date: string;
  recipient: string;
  amount: number;
  status: 'Initiated' | 'Processing' | 'Completed';
  expectedDate: string;
}
