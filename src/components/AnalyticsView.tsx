import React, { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Button, Pagination, Table } from './ui';

interface ChartDataPoint {
  name: string;
  value: number;
}

interface TransactionData {
  [key: string]: string | number;
}

interface Column<T> {
  key: string;
  header: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
}

interface AnalyticsViewProps {
  title: string;
  subtitle?: string;
  kpiLabel: string;
  kpiValue: string;
  kpiChange?: string;
  kpiChangePositive?: boolean;
  chartTitle: string;
  chartData: ChartDataPoint[];
  chartColor: string;
  gradientId: string;
  transactionsTitle: string;
  transactionsData: TransactionData[];
  transactionsColumns: Column<TransactionData>[];
  onBack: () => void;
  viewAllText?: string;
}

const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  title,
  subtitle = 'Detailed breakdown and history',
  kpiLabel,
  kpiValue,
  kpiChange,
  kpiChangePositive = true,
  chartTitle,
  chartData,
  chartColor,
  gradientId,
  transactionsTitle,
  transactionsData,
  transactionsColumns,
  onBack,
  viewAllText = 'View All Transactions',
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(transactionsData.length / itemsPerPage);

  const paginatedData = transactionsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatValue = (value: number) => {
    if (value >= 1000000) return `Rs. ${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `Rs. ${(value / 1000).toFixed(0)}k`;
    return `Rs. ${value}`;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Breadcrumb */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors text-sm font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Header Area */}
      <div>
        <h1 className="text-3xl font-black text-gray-900">{title}</h1>
        <p className="text-gray-500 text-sm mt-1 font-semibold">{subtitle}</p>
      </div>

      {/* KPI Card */}
      <div className="w-full sm:w-64">
        <div
          className={`bg-white p-5 rounded-2xl border-l-4 border border-gray-100 shadow-sm`}
          style={{ borderLeftColor: chartColor }}
        >
          <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{kpiLabel}</p>
          <h3 className="text-2xl font-black text-gray-900 mt-1">{kpiValue}</h3>
          {kpiChange && (
            <p
              className={`text-[10px] font-bold mt-1`}
              style={{ color: kpiChangePositive ? '#10b981' : '#ef4444' }}
            >
              {kpiChangePositive ? '+' : ''}{kpiChange}
            </p>
          )}
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <h3 className="font-black text-gray-900">{chartTitle}</h3>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-1.5 text-xs font-bold text-gray-500 cursor-pointer hover:bg-white transition-all">
            January
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColor} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }}
                tickFormatter={(value) => value === 0 ? '0' : `Rs. ${value / 1000}k`}
              />
              <Tooltip
                cursor={{ stroke: chartColor, strokeWidth: 1 }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 rounded-xl shadow-2xl border border-gray-100 text-center animate-in zoom-in-95 duration-200">
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-1">{data.name}</p>
                        <p className="text-sm font-black" style={{ color: chartColor }}>
                          {formatValue(data.value)}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={chartColor}
                strokeWidth={3}
                fillOpacity={1}
                fill={`url(#${gradientId})`}
                activeDot={{ r: 6, fill: '#fff', stroke: chartColor, strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-gray-900">{transactionsTitle}</h2>

        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
          <Table
            columns={transactionsColumns}
            data={paginatedData}
            keyExtractor={(row) => (row.id as string) || Math.random().toString()}
            hover
          />

          {totalPages > 1 && (
            <div className="p-8 border-t border-gray-100">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          )}

          <div className="p-4 bg-indigo-50/80 flex justify-center border-t border-indigo-100">
            <button className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.25em] hover:underline">
              {viewAllText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
