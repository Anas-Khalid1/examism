import { useMemo } from 'react';
import {
  MOCK_CHART_DATA,
  MOCK_REVENUE_HISTORY_DATA,
  MOCK_PROFIT_HISTORY_DATA,
  MOCK_EXPENSE_HISTORY_DATA,
  MOCK_REVENUE_TRANSACTIONS,
  MOCK_TRANSACTIONS,
  MOCK_EXPENSE_TRANSACTIONS,
  MOCK_AGENTS,
} from '../constants';

// Data access layer - centralized data fetching
// In production, replace mock data with API calls

export const useFinancialData = () => {
  const revenueData = useMemo(() => MOCK_REVENUE_HISTORY_DATA, []);
  const profitData = useMemo(() => MOCK_PROFIT_HISTORY_DATA, []);
  const expenseData = useMemo(() => MOCK_EXPENSE_HISTORY_DATA, []);

  const overviewChartData = useMemo(() => MOCK_CHART_DATA, []);

  return {
    revenueData,
    profitData,
    expenseData,
    overviewChartData,
  };
};

export const useTransactions = (type: 'revenue' | 'profit' | 'expense') => {
  const transactions = useMemo(() => {
    switch (type) {
      case 'revenue':
        return MOCK_REVENUE_TRANSACTIONS;
      case 'profit':
        return MOCK_TRANSACTIONS;
      case 'expense':
        return MOCK_EXPENSE_TRANSACTIONS;
      default:
        return [];
    }
  }, [type]);

  return { transactions };
};

export const useAgents = () => {
  const agents = useMemo(() => MOCK_AGENTS, []);

  const sortedByRevenue = useMemo(() => {
    return [...agents].sort((a, b) => {
      const revenueA = parseFloat(a.revenue.replace(/[^0-9.-]+/g, ''));
      const revenueB = parseFloat(b.revenue.replace(/[^0-9.-]+/g, ''));
      return revenueB - revenueA;
    });
  }, [agents]);

  const sortedByProfit = useMemo(() => {
    return [...agents].sort((a, b) => {
      const profitA = parseFloat(a.profit.replace(/[^0-9.-]+/g, ''));
      const profitB = parseFloat(b.profit.replace(/[^0-9.-]+/g, ''));
      return profitB - profitA;
    });
  }, [agents]);

  return {
    agents,
    sortedByRevenue,
    sortedByProfit,
    totalAgents: agents.length,
  };
};

export const useAgentDetail = (agentId: number) => {
  const agent = useMemo(() => {
    return MOCK_AGENTS.find(a => a.id === agentId);
  }, [agentId]);

  return { agent };
};
