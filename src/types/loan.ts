export interface LoanDetails {
  id: string;
  bankName: string;
  totalAmount: number;
  interestRate: number;
  term: number;
  startDate: string;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  status: 'active' | 'paid off' | 'defaulted';
}

export interface LoanFund {
  date: string;
  id: string;
  amount: string;
}

export interface LoanRepayment {
  date: string;
  status: 'UPCOMING' | 'SCHEDULED' | 'COMPLETED';
  amount: string;
}
