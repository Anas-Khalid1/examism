
import React from 'react';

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

export interface MetricData {
  label: string;
  value: string;
  // Fix: Added React import to resolve "Cannot find namespace 'React'" error for React.ReactNode
  icon?: React.ReactNode;
  color?: string;
  bgColor?: string;
}
