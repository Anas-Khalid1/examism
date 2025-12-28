// Re-export all types from domain-specific files
export * from './agent';
export * from './transaction';
export * from './inventory';
export * from './loan';
export * from './chart';

// View types for navigation
export type View =
  | 'dashboard'
  | 'agent-detail'
  | 'all-agents'
  | 'total-profit'
  | 'total-expenses'
  | 'total-revenue'
  | 'transit-amounts'
  | 'vouchers-inventory'
  | 'loan-details';

// Metric card types
export interface MetricCardProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  iconColor?: string;
  bgColor?: string;
  accentColor?: string;
  isCompact?: boolean;
  onClick?: () => void;
}

// Sidebar menu item
export interface MenuItem {
  id: View;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  sub?: string;
}

// Color palette
export interface ColorPalette {
  primary: string;
  secondary: string;
  success: string;
  danger: string;
  warning: string;
  info: string;
}
